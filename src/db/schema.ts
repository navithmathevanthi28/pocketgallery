import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const savedArtworks = sqliteTable("saved_artworks", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  creator: text("creator"),
  imageUrl: text("image_url"),
  localImage: text("local_image"),
  date: text("date"),
  description: text("description"),
  medium: text("medium"),
  location: text("location"),
  artworkUrl: text("artwork_url"),
});

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
