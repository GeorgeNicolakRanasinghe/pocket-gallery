
import {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { getFavorites } from "../db/favoritesRepository";
import { Artwork } from "../types/artwork";
import { localImageExists } from "../services/imageStorage";

export function useFavorites(active: boolean) {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  const loadFavorites = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setLoading(true);
    setError(null);

    try {
      const records = await getFavorites();

      const savedArtworks = records.map(record => {
        const artwork = JSON.parse(
          record.artworkData
        ) as Artwork;

        return {
          ...artwork,

          localImageUri: localImageExists(
            record.localImageUri
          )
            ? record.localImageUri
            : null,
        };
      });

      if (currentRequest === requestId.current) {
        setArtworks(savedArtworks);
      }
    } catch {
      if (currentRequest === requestId.current) {
        setError(
          "Unable to load saved artworks. Please try again."
        );
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (active) {
      void loadFavorites();
    }

    return () => {
      requestId.current++;
    };
  }, [active, loadFavorites]);

  return {
    artworks,
    loading,
    error,
    loadFavorites,
  };
}
