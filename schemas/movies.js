/*
 * Author: Zain Ahmed
 * Date: December 4, 2026
 * Description:
 * This file holds the Zod rules for a movie, shared by the form and the API routes.
 * Its inputs are a movie's title, actors and release year.
 * movieFormSchema checks what the admin types (actors as one comma-separated line);
 * movieSchema checks what the API routes receive (actors as a list of names).
 * The rules match the database: title 1-200 characters, year 1888 to 2100.
 * The output is the two schemas and toMovie(), which turns form values into a movie.
 */

import { z } from "zod";

// ---------- Rules shared by both schemas ----------
const title = z
  .string()
  .trim()
  .min(1, "Enter a title.")
  .max(200, "The title must be 200 characters or fewer.");

// A blank box becomes undefined, so it shows "Enter a year." instead of counting as 0
const releaseYear = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce
    .number({ error: "Enter a year." })
    .int("The year must be a whole number.")
    .min(1888, "The year must be 1888 or later.")
    .max(2100, "The year must be 2100 or earlier.")
);

// ---------- What the form checks ----------
export const movieFormSchema = z.object({
  title,
  actors: z.string().trim().max(1000, "The actors list is too long."),
  release_year: releaseYear,
});

// ---------- What the API routes check ----------
export const movieSchema = z.object({
  title,
  actors: z
    .array(z.string().trim().min(1).max(100))
    .max(50, "A movie can have at most 50 actors."),
  release_year: releaseYear,
});

// Turn the form's "Keanu Reeves, Carrie-Anne Moss" line into ["Keanu Reeves", "Carrie-Anne Moss"]
export const toMovie = (formValues) => ({
  title: formValues.title,
  actors: formValues.actors
    .split(",")
    .map((name) => name.trim())
    .filter((name) => name !== ""),
  release_year: formValues.release_year,
});
