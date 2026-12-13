import { useState, useRef } from "react";
import { Artwork, searchArtworks } from "../api/museum";

const PAGE_SIZE = 20;

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [lastQuery, setLastQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const busy = useRef(false);

  const search = async (query: string) => {
    const cleanQuery = query.trim();

    if (busy.current) return;

    if (!cleanQuery) {
      setError("Please enter an artwork name.");
      return;
    }

    busy.current = true;

    try {
      setLoading(true);
      setError(null);
      setArtworks([]);
      setTotal(0);
      setLastQuery(cleanQuery);
      setHasSearched(true);

      const result = await searchArtworks(
        cleanQuery,
        0,
        PAGE_SIZE
      );

      setArtworks(result.items);
      setTotal(result.total);
    } catch {
      setError("Could not load artworks. Please try again.");
    } finally {
      setLoading(false);
      busy.current = false;
    }
  };

  const loadMore = async () => {
    if (
      busy.current ||
      !lastQuery ||
      artworks.length >= total
    ) {
      return;
    }

    busy.current = true;

    try {
      setLoading(true);
      setError(null);

      const result = await searchArtworks(
        lastQuery,
        artworks.length,
        PAGE_SIZE
      );

      setArtworks((previous) => [
        ...previous,
        ...result.items,
      ]);

      setTotal(result.total);
    } catch {
      setError("Could not load more artworks. Please try again.");
    } finally {
      setLoading(false);
      busy.current = false;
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
