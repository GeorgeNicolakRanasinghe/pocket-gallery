
import { useState, useEffect, useRef, useCallback } from "react";

import {
  saveFavorite,
  removeFavorite,
  getFavoriteArtwork,
} from "../db/favoritesRepository";

import { Artwork } from "../types/artwork";
import { useSettings } from "../context/SettingsContext";

export function useFavorite(artwork: Artwork) {
  const { settings, loading } = useSettings();
  const dataSaver = loading || settings.dataSaver;
  const [saved, setSaved] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const [localImageUri, setLocalImageUri] =
    useState<string | null>(artwork.localImageUri || null);

  const actionLock = useRef(false);

  const readFavorite = useCallback(() => {
    return getFavoriteArtwork(artwork.id)
      .then(result => {
        setSaved(result !== null);
        setLocalImageUri(result?.localImageUri || null);
      })
      .catch(() => setError("Unable to check favourite status."))
      .finally(() => setChecking(false));
  }, [artwork.id]);

  useEffect(() => {
    void readFavorite();
  }, [readFavorite]);

  function checkFavorite() {
    setChecking(true);
    setError(null);
    return readFavorite();
  }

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
        await saveFavorite(artwork, { downloadImage: !dataSaver });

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
            dataSaver
              ? "Artwork information saved. Data saver skipped the image download."
              : "Artwork saved. Image could not be downloaded."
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
    dataSaver,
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
