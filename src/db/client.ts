import { open, type Scalar } from '@op-engineering/op-sqlite';
import { drizzle } from 'drizzle-orm/sqlite-proxy';
import * as schema from './schema';

const DATABASE_NAME = 'trailhead.db';

export const sqliteDb = open({ name: DATABASE_NAME });
// drizzle-orm 0.45's op-sqlite driver calls executeAsync, which op-sqlite 17+ removed
// (drizzle-team/drizzle-orm#5928, fixed only in 1.0 RCs), so drizzle goes through its proxy driver.
export const db = drizzle(
  async (query, params, method) => {
    const { rawRows } = await sqliteDb.executeRaw(query, params as Scalar[]);
    return { rows: method === 'get' ? rawRows[0] : rawRows };
  },
  { schema },
);

/**
 * Creates the schema if it is missing. Drizzle's migration generator needs a
 * bundler plugin to inline .sql files, which is more machinery than a
 * three-table schema warrants, so the DDL lives here directly.
 */
export function initializeDatabase(): void {
  sqliteDb.executeSync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS hikes (
      id TEXT PRIMARY KEY NOT NULL,
      trail_id TEXT,
      title TEXT NOT NULL,
      started_at TEXT NOT NULL,
      duration_seconds INTEGER NOT NULL,
      distance_meters REAL NOT NULL,
      elevation_gain_meters REAL NOT NULL,
      notes TEXT
    );
    CREATE TABLE IF NOT EXISTS hike_points (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      hike_id TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      elevation REAL,
      timestamp INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS hike_photos (
      id TEXT PRIMARY KEY NOT NULL,
      hike_id TEXT NOT NULL,
      uri TEXT NOT NULL,
      captured_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_hike_points_hike ON hike_points (hike_id);
    CREATE INDEX IF NOT EXISTS idx_hike_photos_hike ON hike_photos (hike_id);
  `);
}

export function resetDatabase(): void {
  sqliteDb.executeSync(`
    DROP TABLE IF EXISTS hike_photos;
    DROP TABLE IF EXISTS hike_points;
    DROP TABLE IF EXISTS hikes;
  `);
  initializeDatabase();
}
