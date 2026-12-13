
import { eq, desc } from "drizzle-orm";

import { db } from "./database";
import { favorites } from "./schema";
import { Artwork } from "../types/artwork";

import {
  downloadArtworkImage,
  deleteArtworkImage,
  localImageExists,
} from "../services/imageStorage";

export async function saveFavorite(
  artwork: Artwork,
  { downloadImage = true }: { downloadImage?: boolean } = {}
) {
  let savedImageUri = artwork.localImageUri ?? null;

  const imageUrl = artwork.images?.web?.url || null;

  if (!localImageExists(savedImageUri)) {
    savedImageUri = downloadImage && imageUrl
      ? await downloadArtworkImage(artwork.id, imageUrl)
      : null;
  }

  await db
    .insert(favorites)
    .values({
      id: artwork.id,

      title: artwork.title || "Untitled artwork",

      artist:
        artwork.creators?.[0]?.description ||
        "Unknown artist",

      creationDate: artwork.creation_date,

      description: artwork.description,

      imageUrl,

      localImageUri: savedImageUri,

      artworkData: JSON.stringify(artwork),

      savedAt: new Date().toISOString(),
    })
    .onConflictDoNothing();

  if (savedImageUri) {
    await db
      .update(favorites)
      .set({
        localImageUri: savedImageUri,
      })
      .where(eq(favorites.id, artwork.id));
  }
}

export async function removeFavorite(id: number) {
  const result = await db
    .select()
    .from(favorites)
    .where(eq(favorites.id, id))
    .limit(1);

  await db
    .delete(favorites)
    .where(eq(favorites.id, id));

  if (result.length > 0) {
    deleteArtworkImage(result[0].localImageUri);
  }
}

export async function getFavorites() {
  return await db
    .select()
    .from(favorites)
    .orderBy(desc(favorites.savedAt));
}

export async function isFavorite(
  id: number
): Promise<boolean> {
  const result = await db
    .select()
    .from(favorites)
    .where(eq(favorites.id, id))
    .limit(1);

  return result.length > 0;
}

export async function getFavoriteArtwork(
  id: number
): Promise<Artwork | null> {
  const result = await db
    .select()
    .from(favorites)
    .where(eq(favorites.id, id))
    .limit(1);

  if (result.length === 0) {
    return null;
  }

  const record = result[0];

  const artwork = JSON.parse(
    record.artworkData
  ) as Artwork;

  return {
    ...artwork,
    localImageUri: localImageExists(record.localImageUri)
      ? record.localImageUri
      : null,
  };
}
