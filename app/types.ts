export type CastMember = { actor: string; character: string };
export type Movie = { title: string; awardYear: number; rating: number; genres: string[]; synopsis: string; imageUrl: string; cast: CastMember[] };

export const defaultMovie: Movie = {
  title: "The Last Horizon",
  awardYear: 2026,
  rating: 8.7,
  genres: ["Drama", "Science Fiction"],
  synopsis: "At the edge of a vanishing world, an astronomer and her estranged daughter follow a mysterious signal across the salt flats—discovering that the distance between them may be greater than the stars, and far easier to cross.",
  imageUrl: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=90",
  cast: [
    { actor: "Mara Voss", character: "Dr. Elian Vale" },
    { actor: "Jonas Reed", character: "Silas North" },
    { actor: "Amara Chen", character: "June Vale" },
    { actor: "Theo Mercer", character: "The Observer" },
  ],
};
