/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This API route answers /api/movies with the list of movies from the database.
 * It takes no input; anyone may read the movie list, logged in or not.
 * It asks Supabase for every movie, sorted by title.
 * If the database returns an error, it answers status 500 with the error message.
 * The output is the movies as JSON: id, title, actors and release_year.
 */

import { supabase } from "@/lib/supabase";

// GET /api/movies: every movie, sorted by title
export const GET = async () => {
  const { data, error } = await supabase
    .from("movies")
    .select("id, title, actors, release_year")
    .order("title");

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json(data);
};
