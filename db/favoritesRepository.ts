
import { eq, desc } from "drizzle-orm";

import { db } from "./database";
import { favorites } from "./schema";
import { Artwork } from "../types/artwork";

export async function saveFavorite(
  artwork: Artwork,
  localImageUri: string | null = null
) {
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

      imageUrl: artwork.images?.web?.url || null,

      localImageUri,

      artworkData: JSON.stringify(artwork),

      savedAt: new Date().toISOString(),
    })
    .onConflictDoNothing();
}

export async function removeFavorite(id: number) {
  await db
    .delete(favorites)
    .where(eq(favorites.id, id));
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

  return JSON.parse(result[0].artworkData) as Artwork;
}
