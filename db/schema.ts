import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const movies = sqliteTable("movies", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  awardYear: integer("award_year").notNull(),
  rating: real("rating").notNull(),
  genres: text("genres").notNull(),
  synopsis: text("synopsis").notNull(),
  imageUrl: text("image_url").notNull().default(""),
  cast: text("cast").notNull(),
  updatedAt: text("updated_at").notNull(),
});
