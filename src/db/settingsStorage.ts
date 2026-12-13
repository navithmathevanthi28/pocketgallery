import { eq } from "drizzle-orm";
import { db } from "./database";
import { settings } from "./schema";

export async function getSetting(
  key: string,
  fallback: string
) {
  const result = await db.select()
    .from(settings)
    .where(eq(settings.key, key));

  return result[0]?.value ?? fallback;
}

export async function setSetting(
  key: string,
  value: string
) {
  await db.insert(settings)
    .values({ key, value })
    .onConflictDoUpdate({
      target: settings.key,
      set: { value },
    });
}
