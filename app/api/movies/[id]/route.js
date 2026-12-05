/*
 * Author: Zain Ahmed
 * Date: December 4, 2026
 * Description:
 * This API route answers /api/movies/[id], where [id] is one movie's id.
 * PUT replaces that movie's title, actors and release year; DELETE removes the movie.
 * Both need the Authorization header (401 without it) and ask the database as that user,
 * so the row level security policies only let admins change movies.
 * When the database changes no row, the user is not an admin or the movie is gone: 403 or 404.
 * The output is the updated movie as JSON for PUT, and { id } for DELETE.
 */

import { supabase, supabaseAs } from "@/lib/supabase";
import { movieSchema } from "@/schemas/movies";

// ---------- Helpers ----------

// The id must be a positive whole number
const readId = async (params) => {
  const { id } = await params;
  const number = Number(id);
  return Number.isInteger(number) && number > 0 ? number : null;
};

// No row changed: tell "movie does not exist" (404) apart from "not allowed" (403)
const noRowAnswer = async (id, action) => {
  const { data } = await supabase.from("movies").select("id").eq("id", id).maybeSingle();
  if (!data) {
    return Response.json({ error: "That movie does not exist." }, { status: 404 });
  }
  return Response.json({ error: "Only admins can " + action + " movies." }, { status: 403 });
};

// ---------- PUT /api/movies/[id]: edit a movie (admins only) ----------
export const PUT = async (request, { params }) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return Response.json({ error: "Log in first." }, { status: 401 });
  }

  const id = await readId(params);
  if (!id) {
    return Response.json({ error: "That movie id is not valid." }, { status: 400 });
  }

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
    .update(result.data)
    .eq("id", id)
    .select("id, title, actors, release_year");

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    return noRowAnswer(id, "edit");
  }
  return Response.json(data[0]);
};

// ---------- DELETE /api/movies/[id]: delete a movie (admins only) ----------
export const DELETE = async (request, { params }) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return Response.json({ error: "Log in first." }, { status: 401 });
  }

  const id = await readId(params);
  if (!id) {
    return Response.json({ error: "That movie id is not valid." }, { status: 400 });
  }

  const { data, error } = await supabaseAs(authHeader)
    .from("movies")
    .delete()
    .eq("id", id)
    .select("id");

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    return noRowAnswer(id, "delete");
  }
  return Response.json({ id });
};
