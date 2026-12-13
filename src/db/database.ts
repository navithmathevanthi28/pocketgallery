import * as SQLite from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as schema from "./schema";

const sqlite = SQLite.openDatabaseSync("pocketgallery.db");

sqlite.execSync(`
  CREATE TABLE IF NOT EXISTS saved_artworks (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    creator TEXT,
    image_url TEXT,
    local_image TEXT,
    date TEXT,
    description TEXT,
    medium TEXT,
    location TEXT,
    artwork_url TEXT
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL
  );
`);

export const db = drizzle(sqlite, { schema });
