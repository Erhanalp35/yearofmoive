import type { Movie } from "../../types";
import { isAuthorized } from "../../server/auth";
import { getMovie, saveMovie } from "../../server/movie-store";

function valid(movie:Movie) { return movie && movie.title?.trim() && movie.synopsis?.trim() && Number.isInteger(movie.awardYear) && movie.awardYear>=1888 && movie.awardYear<=2200 && movie.rating>=0 && movie.rating<=10 && Array.isArray(movie.genres) && movie.genres.length>0 && movie.genres.every(Boolean) && Array.isArray(movie.cast) && movie.cast.length>0 && movie.cast.every(p=>p.actor?.trim()&&p.character?.trim()); }
export async function GET() { try { return Response.json({movie:await getMovie()}); } catch (error) { console.error("movie-read",error); return Response.json({error:"The feature is temporarily unavailable."},{status:500}); } }
export async function POST(request:Request) {
  if (!await isAuthorized(request)) return Response.json({error:"Your moderation session has expired. Please log in again."},{status:401});
  const movie=await request.json() as Movie;
  if (!valid(movie)) return Response.json({error:"Please review the required movie details."},{status:400});
  const cleaned={...movie,title:movie.title.trim(),synopsis:movie.synopsis.trim(),genres:movie.genres.map(g=>g.trim()),cast:movie.cast.map(p=>({actor:p.actor.trim(),character:p.character.trim()}))};
  try { return Response.json({movie:await saveMovie(cleaned)}); } catch { return Response.json({error:"Your changes could not be saved."},{status:500}); }
}
