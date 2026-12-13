import { useState, useRef, useEffect, useCallback } from "react";
import { Artwork, searchArtworks } from "../api/museum";
import { setSetting } from "../db/settingsStorage";

const PAGE_SIZE = 20;

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [lastQuery, setLastQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const request = useRef<AbortController | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    return () => request.current?.abort();
  }, []);

  const search = useCallback(async (query: string) => {
    const cleanQuery = query.trim();

    request.current?.abort();

    if (!cleanQuery) {
      busy.current = false;
      setLoading(false);
      setError("Please enter an artwork name.");
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    busy.current = true;

    setLoading(true);
    setError(null);
    setArtworks([]);
    setTotal(0);
    setLastQuery(cleanQuery);
    setHasSearched(true);

    try {
      await setSetting("lastSearch", cleanQuery);

      if (controller.signal.aborted) return;

      const result = await searchArtworks(
        cleanQuery,
        0,
        PAGE_SIZE,
        controller.signal
      );

      if (!controller.signal.aborted) {
        setArtworks(result.items);
        setTotal(result.total);
      }
    } catch {
      if (!controller.signal.aborted) {
        setError(
          "Could not load artworks. Check your connection and try again."
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
        busy.current = false;
      }
    }
  }, []);

  const loadMore = async () => {
    if (
      busy.current ||
      !lastQuery ||
      artworks.length >= total
    ) return;

    const controller = new AbortController();
    request.current = controller;
    busy.current = true;

    setLoading(true);
    setError(null);

    try {
      const result = await searchArtworks(
        lastQuery,
        artworks.length,
        PAGE_SIZE,
        controller.signal
      );

      if (!controller.signal.aborted) {
        setArtworks(previous => [
          ...previous,
          ...result.items,
        ]);
        setTotal(result.total);
      }
    } catch {
      if (!controller.signal.aborted) {
        setError("Could not load more artworks. Try again.");
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
        busy.current = false;
      }
    }
  };

  return {
    artworks,
    loading,
    error,
    total,
    search,
    loadMore,
    lastQuery,
    hasSearched,
  };
}
