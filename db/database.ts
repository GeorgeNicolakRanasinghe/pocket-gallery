
import * as SQLite from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as schema from "./schema";

const sqlite = SQLite.openDatabaseSync(
  "pocket-gallery.db"
);

export const db = drizzle(sqlite, { schema });

export function initializeDatabase() {
  sqlite.execSync(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      artist TEXT NOT NULL,
      creation_date TEXT,
      description TEXT,
      image_url TEXT,
      local_image_uri TEXT,
      artwork_data TEXT NOT NULL,
      saved_at TEXT NOT NULL
    );
  `);
}

initializeDatabase();
