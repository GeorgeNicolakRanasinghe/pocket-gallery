import { useState, useRef, useEffect } from "react";
import { Artwork } from "../types/artwork";
import { searchArtworks, PAGE_SIZE } from "../api/artworkApi";

export function useArtworkSearch() {
  const [query, setQuery] = useState("");
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [searched, setSearched] = useState(false);

  const activeQuery = useRef("");
  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => controller.current?.abort();
  }, []);

  async function loadArtworks(
    searchQuery: string,
    nextPage: number
  ) {
    controller.current?.abort();

    const request = new AbortController();
    controller.current = request;

    setLoading(true);
    setError(null);
    setSearched(true);

    if (nextPage === 1) {
      setArtworks([]);
      setHasMore(false);
      setPage(1);
    }

    try {
      const result = await searchArtworks(
        searchQuery,
        nextPage,
        request.signal
      );

      if (request.signal.aborted) return;

      setArtworks(previous => {
  const combined =
    nextPage === 1
      ? result.data
      : [...previous, ...result.data];

  const uniqueArtworks = Array.from(
    new Map(
      combined.map(artwork => [artwork.id, artwork])
    ).values()
  );

  return uniqueArtworks;
});

      setPage(nextPage);

      setHasMore(
        nextPage * PAGE_SIZE < result.info.total &&
        result.data.length > 0
      );
    } catch {
      if (!request.signal.aborted) {
        setError(
          "Unable to load artworks. Check your connection and try again."
        );
      }
    } finally {
      if (!request.signal.aborted) {
        setLoading(false);
      }
    }
  }

  function search() {
    const value = query.trim();

    if (!value) {
      controller.current?.abort();
      setLoading(false);
      setError("Please enter a search keyword.");
      return;
    }

    activeQuery.current = value;
    loadArtworks(value, 1);
  }

  function loadMore() {
    if (!loading && hasMore) {
      loadArtworks(activeQuery.current, page + 1);
    }
  }

  return {
    query,
    setQuery,
    artworks,
    loading,
    error,
    searched,
    hasMore,
    search,
    loadMore,
  };
}