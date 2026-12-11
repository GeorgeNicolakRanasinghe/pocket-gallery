
import {
  saveFavorite,
  getFavorites,
  isFavorite,
  removeFavorite,
} from "./favoritesRepository";

import { Artwork } from "../types/artwork";

export async function testDatabase() {
  const testArtwork: Artwork = {
    id: -999999,
    title: "Database Test Artwork",
    creation_date: "2026",
    creators: [
      {
        description: "Test Artist",
      },
    ],
    description: "Testing SQLite and Drizzle",
    type: "Painting",
    culture: [],
    url: "",
  };

  try {
    await saveFavorite(testArtwork);

    const saved = await isFavorite(testArtwork.id);

    console.log("DATABASE SAVE:", saved ? "PASS" : "FAIL");

    const favorites = await getFavorites();

    const found = favorites.some(
      item => item.id === testArtwork.id
    );

    console.log("DATABASE READ:", found ? "PASS" : "FAIL");

    await removeFavorite(testArtwork.id);

    const remaining = await isFavorite(testArtwork.id);

    console.log(
      "DATABASE REMOVE:",
      !remaining ? "PASS" : "FAIL"
    );
  } catch (error) {
    console.error("DATABASE TEST FAILED:", error);
  }
}
