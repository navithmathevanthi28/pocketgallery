import { useEffect, useState } from "react";
import {
  ArtworkDetail,
  getArtworkDetail,
} from "../api/museum";
import { getSavedArtwork } from "../db/artworkStorage";

export function useArtworkDetail(id: string) {
  const [artwork, setArtwork] =
    useState<ArtworkDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setArtwork(null);

    async function load() {
      try {
        const saved = await getSavedArtwork(Number(id));

        const result = saved
          ? {
              ...saved,
              imageUrl: saved.localImage ?? saved.imageUrl,
            }
          : await getArtworkDetail(id, controller.signal);

        if (!controller.signal.aborted) {
          setArtwork(result);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(
            "Could not load artwork. Check your connection and try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => controller.abort();
  }, [id, attempt]);

  return {
    artwork,
    loading,
    error,
    retry: () => setAttempt((value) => value + 1),
  };
}
