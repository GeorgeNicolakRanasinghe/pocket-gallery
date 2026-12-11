
import {
  sqliteTable,
  integer,
  text,
} from "drizzle-orm/sqlite-core";

export const favorites = sqliteTable("favorites", {
  id: integer("id").primaryKey(),

  title: text("title").notNull(),

  artist: text("artist").notNull(),

  creationDate: text("creation_date"),

  description: text("description"),

  imageUrl: text("image_url"),

  localImageUri: text("local_image_uri"),

  artworkData: text("artwork_data").notNull(),

  savedAt: text("saved_at").notNull(),
});

export type Favorite = typeof favorites.$inferSelect;
