import { eq } from "drizzle-orm";
import * as FileSystem from "expo-file-system/legacy";

import { db } from "./database";
import { savedArtworks } from "./schema";
import { ArtworkDetail } from "../api/museum";

export async function saveArtwork(artwork: ArtworkDetail) {
  if (await getSavedArtwork(artwork.id)) return;

  let localImage: string | null = null;

  if (artwork.imageUrl) {
    if (!FileSystem.documentDirectory) {
      throw new Error("Storage unavailable");
    }

    const destination =
      FileSystem.documentDirectory +
      "artwork-" + artwork.id + ".jpg";

    const download = await FileSystem.downloadAsync(
      artwork.imageUrl,
      destination
    );

    if (download.status !== 200) {
      throw new Error("Image download failed");
    }

    localImage = download.uri;
  }

  await db.insert(savedArtworks)
    .values({
      ...artwork,
      localImage,
    })
    .onConflictDoNothing();
}

export async function getSavedArtworks() {
  return await db.select().from(savedArtworks);
}

export async function getSavedArtwork(id: number) {
  const result = await db.select()
    .from(savedArtworks)
    .where(eq(savedArtworks.id, id));

  return result[0] ?? null;
}

export async function removeArtwork(id: number) {
  const artwork = await getSavedArtwork(id);

  await db.delete(savedArtworks)
    .where(eq(savedArtworks.id, id));

  if (artwork?.localImage) {
    await FileSystem.deleteAsync(
      artwork.localImage,
      { idempotent: true }
    );
  }
}
