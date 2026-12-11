
import { useState, useEffect, useRef } from "react";

import {
  saveFavorite,
  removeFavorite,
  isFavorite,
} from "../db/favoritesRepository";

import { Artwork } from "../types/artwork";

export function useFavorite(artwork: Artwork) {
  const [saved, setSaved] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const actionLock = useRef(false);

  async function checkFavorite() {
    setChecking(true);
    setError(null);

    try {
      const result = await isFavorite(artwork.id);
      setSaved(result);
    } catch {
      setError("Unable to check favourite status.");
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    checkFavorite();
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
        setMessage("Artwork removed from favourites.");
      } else {
        await saveFavorite(artwork);
        setSaved(true);
        setMessage("Artwork saved to favourites.");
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
    toggleFavorite,
    checkFavorite,
  };
}
