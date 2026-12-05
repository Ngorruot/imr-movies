/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This API route answers /api/movies with the list of movies from the database.
 * GET takes no input; anyone may read the movie list, logged in or not.
 * It asks Supabase for every movie, sorted by title.
 * If the database returns an error, it answers status 500 with the error message.
 * The output is the movies as JSON: id, title, actors and release_year.
 *
 * Updated by Zain Ahmed, December 4, 2026:
 * added POST, which lets an admin add a movie. It needs the Authorization header (401 without it),
 * checks the body with movieSchema (400 if it is wrong) and answers 403 if the user is not an admin.
 * On success it answers 201 with the new movie.
 */

import { supabase, supabaseAs } from "@/lib/supabase";
import { movieSchema } from "@/schemas/movies";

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

// POST /api/movies: add a movie (admins only)
export const POST = async (request) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return Response.json({ error: "Log in first." }, { status: 401 });
  }

  // Check the body before it reaches the database
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The request body must be JSON." }, { status: 400 });
  }
  const result = movieSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: result.error.issues[0].message }, { status: 400 });
  }

  const { data, error } = await supabaseAs(authHeader)
    .from("movies")
    .insert(result.data)
    .select("id, title, actors, release_year")
    .single();

  if (error) {
    // 42501 is the database's "permission denied": the row level security blocked a non-admin
    const status = error.code === "42501" ? 403 : 500;
    const message = status === 403 ? "Only admins can add movies." : error.message;
    return Response.json({ error: message }, { status });
  }
  return Response.json(data, { status: 201 });
};
