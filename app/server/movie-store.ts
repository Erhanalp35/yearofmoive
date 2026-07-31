import { env } from "cloudflare:workers";
import { defaultMovie, type Movie } from "../types";

type DbRow = { title:string; award_year:number; rating:number; genres:string; synopsis:string; image_url:string; cast:string };

async function ready() {
  const db = env.DB;
  if (!db) throw new Error("Movie storage is unavailable.");
  await db.prepare(`CREATE TABLE IF NOT EXISTS movies (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    award_year INTEGER NOT NULL,
    rating REAL NOT NULL,
    genres TEXT NOT NULL,
    synopsis TEXT NOT NULL,
    image_url TEXT NOT NULL DEFAULT '',
    cast TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`).run();
  return db;
}

export async function getMovie(): Promise<Movie> {
  const db = await ready();
  const row = await db.prepare('SELECT title, award_year, rating, genres, synopsis, image_url, "cast" AS cast FROM movies WHERE id = 1').first<DbRow>();
  if (!row) { await saveMovie(defaultMovie); return defaultMovie; }
  return { title:row.title, awardYear:row.award_year, rating:row.rating, genres:JSON.parse(row.genres), synopsis:row.synopsis, imageUrl:row.image_url, cast:JSON.parse(row.cast) };
}

export async function saveMovie(movie: Movie): Promise<Movie> {
  const db = await ready();
  await db.prepare(`INSERT INTO movies (id,title,award_year,rating,genres,synopsis,image_url,"cast",updated_at)
    VALUES (1,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title, award_year=excluded.award_year,
    rating=excluded.rating, genres=excluded.genres, synopsis=excluded.synopsis, image_url=excluded.image_url,
    "cast"=excluded."cast", updated_at=excluded.updated_at`).bind(movie.title,movie.awardYear,movie.rating,JSON.stringify(movie.genres),movie.synopsis,movie.imageUrl,JSON.stringify(movie.cast),new Date().toISOString()).run();
  return movie;
}
