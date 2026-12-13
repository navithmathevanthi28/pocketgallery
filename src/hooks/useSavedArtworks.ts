import { useState, useCallback, useRef } from "react";
import { useFocusEffect } from "expo-router";

import {
  getSavedArtworks,
  removeArtwork,
} from "../db/artworkStorage";

type SavedArtwork =
  Awaited<ReturnType<typeof getSavedArtworks>>[number];

export function useSavedArtworks() {
  const [artworks, setArtworks] = useState<SavedArtwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const busy = useRef(false);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const results = await getSavedArtworks();
      setArtworks(results);
    } catch {
      setError("Could not load saved artworks. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  const remove = async (id: number) => {
    if (busy.current) return;

    busy.current = true;

    try {
      setError("");
      setSuccess("");
      await removeArtwork(id);
      await refresh();
      setSuccess("Artwork removed.");
    } catch {
      setError("Could not remove artwork. Please try again.");
    } finally {
      busy.current = false;
    }
  };

  return {
    artworks,
    loading,
    error,
    success,
    refresh,
    remove,
  };
}
