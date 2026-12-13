
import { useState, useEffect, useRef } from "react";

import {
  saveFavorite,
  removeFavorite,
  getFavoriteArtwork,
} from "../db/favoritesRepository";

import { Artwork } from "../types/artwork";

export function useFavorite(artwork: Artwork) {
  const [saved, setSaved] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const [localImageUri, setLocalImageUri] =
    useState<string | null>(artwork.localImageUri || null);

  const actionLock = useRef(false);

  async function checkFavorite() {
    setChecking(true);
    setError(null);

    try {
      const result = await getFavoriteArtwork(artwork.id);

      setSaved(result !== null);
      setLocalImageUri(result?.localImageUri || null);
    } catch {
      setError("Unable to check favourite status.");
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    void checkFavorite();
  }, [artwork.id]);

  async function toggleFavorite() {
    if (actionLock.current || checking) return;

    actionLock.current = true;

    setBusy(true);
    setError(null);
    setMessage(null);

    try {
      if (saved) {
        await removeFavorite(artwork.id);

        setSaved(false);
        setLocalImageUri(null);

        setMessage(
          "Artwork removed from favourites."
        );
      } else {
        await saveFavorite(artwork);

        const result = await getFavoriteArtwork(
          artwork.id
        );

        setSaved(true);
        setLocalImageUri(
          result?.localImageUri || null
        );

        if (result?.localImageUri) {
          setMessage(
            "Artwork and image saved for offline viewing."
          );
        } else if (artwork.images?.web?.url) {
          setMessage(
            "Artwork saved. Image could not be downloaded."
          );
        } else {
          setMessage(
            "Artwork information saved for offline viewing."
          );
        }
      }
    } catch {
      setError(
        "Unable to update favourites. Please try again."
      );
    } finally {
      actionLock.current = false;
      setBusy(false);
    }
  }

  return {
    saved,
    checking,
    busy,
    error,
    message,
    localImageUri,
    toggleFavorite,
    checkFavorite,
  };
}
