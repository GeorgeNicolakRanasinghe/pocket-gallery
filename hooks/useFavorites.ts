
import { useState, useEffect } from "react";

import { getFavorites } from "../db/favoritesRepository";
import { Artwork } from "../types/artwork";
import { localImageExists } from "../services/imageStorage";

export function useFavorites(active: boolean) {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [refresh, setRefresh] = useState(0);

  function loadFavorites() {
    setLoading(true);
    setError(null);
    setRefresh(value => value + 1);
  }

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    getFavorites()
      .then(records => {
        if (cancelled) return;
        const savedArtworks = records.map(record => {
          const artwork = JSON.parse(record.artworkData) as Artwork;
          return {
            ...artwork,
            localImageUri: localImageExists(record.localImageUri)
              ? record.localImageUri
              : null,
          };
        });

        setError(null);
        setArtworks(savedArtworks);
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load saved artworks. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [active, refresh]);

  return {
    artworks,
    loading,
    error,
    loadFavorites,
  };
}
