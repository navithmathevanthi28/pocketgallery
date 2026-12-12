
import { useState } from "react";
import { Artwork, searchArtworks } from "../api/museum";

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const search = async (query: string) => {
    if (!query.trim()) {
      setArtworks([]);
      setTotal(0);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const result = await searchArtworks(query, 0, 20);

      setArtworks(result.items);
      setTotal(result.total);
    } catch {
      setError("Could not load artworks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    artworks,
    loading,
    error,
    total,
    search,
  };
}
