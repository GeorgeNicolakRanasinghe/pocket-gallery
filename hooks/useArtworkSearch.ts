import { useState, useRef, useEffect } from "react";
import { Artwork } from "../types/artwork";
import { searchArtworks, PAGE_SIZE, DATA_SAVER_PAGE_SIZE } from "../api/artworkApi";
import { useSettings } from "../context/SettingsContext";

export function useArtworkSearch() {
  const { settings, loading: settingsLoading } = useSettings();
  const dataSaver = settingsLoading || settings.dataSaver;
  const limit = dataSaver ? DATA_SAVER_PAGE_SIZE : PAGE_SIZE;
  const [query, setQuery] = useState("");
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [searched, setSearched] = useState(false);

  const activeQuery = useRef("");
  const failedOffset = useRef<number | null>(null);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => controller.current?.abort();
  }, []);

  async function loadArtworks(
    searchQuery: string,
    skip: number
  ) {
    controller.current?.abort();

    const request = new AbortController();
    controller.current = request;
    failedOffset.current = null;

    setLoading(true);
    setError(null);
    setSearched(true);

    if (skip === 0) {
      setArtworks([]);
      setHasMore(false);
      setOffset(0);
    }

    try {
      const result = await searchArtworks(
        searchQuery,
        skip,
        limit,
        request.signal
      );

      if (request.signal.aborted) return;

      setArtworks(previous => {
        const combined = skip === 0 ? result.data : [...previous, ...result.data];
        return Array.from(
          new Map(combined.map(artwork => [artwork.id, artwork])).values()
        );
      });

      // Count API rows before deduplication so changing page size keeps our place.
      const nextOffset = skip + result.data.length;
      setOffset(nextOffset);
      setHasMore(nextOffset < result.info.total && result.data.length > 0);
    } catch {
      if (!request.signal.aborted) {
        failedOffset.current = skip;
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

  function clearSearch() {
    controller.current?.abort();
    activeQuery.current = "";
    failedOffset.current = null;
    setQuery("");
    setArtworks([]);
    setLoading(false);
    setError(null);
    setSearched(false);
    setOffset(0);
    setHasMore(false);
  }

  function search() {
    const value = query.trim();

    if (!value) {
      controller.current?.abort();
      failedOffset.current = null;
      setLoading(false);
      setError("Please enter a search keyword.");
      return;
    }

    activeQuery.current = value;
    loadArtworks(value, 0);
  }

  function retry() {
    const skip = failedOffset.current;
    if (skip === null || query.trim() !== activeQuery.current) {
      search();
      return;
    }
    void loadArtworks(activeQuery.current, skip);
  }

  function loadMore() {
    if (!loading && hasMore) {
      loadArtworks(activeQuery.current, offset);
    }
  }

  return {
    dataSaver,
    query,
    setQuery,
    artworks,
    loading,
    error,
    searched,
    hasMore,
    search,
    clearSearch,
    retry,
    loadMore,
  };
}
