"use client";

/*
 * Author: Zain Ahmed
 * Date: December 4, 2026
 * Description:
 * This form lets an admin add a new movie or edit one that exists.
 * Its props are movie (the movie to edit, or null to add one), onSave and onCancel.
 * The fields are checked by movieFormSchema through React Hook Form,
 * then sent to POST /api/movies or PUT /api/movies/[id] with the admin's access token.
 * The route's error message is shown under the form if anything goes wrong.
 * The output is a saved movie; onSave is called so the list can reload.
 */

import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthContext } from "./AuthProvider";
import { movieFormSchema, toMovie } from "@/schemas/movies";
import styles from "./MovieForm.module.css";

export default function MovieForm({ movie = null, onSave, onCancel }) {
  const { session } = useContext(AuthContext);
  const [serverError, setServerError] = useState("");
  const isEditing = movie !== null;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(movieFormSchema),
    defaultValues: {
      title: movie ? movie.title : "",
      actors: movie && Array.isArray(movie.actors) ? movie.actors.join(", ") : "",
      release_year: movie ? movie.release_year : "",
    },
  });

  // ----- Send the movie to the API route -----
  const onSubmit = async (formValues) => {
    setServerError("");

    if (!session) {
      setServerError("Your session has ended. Log in again.");
      return;
    }

    try {
      const response = await fetch(isEditing ? "/api/movies/" + movie.id : "/api/movies", {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + session.access_token,
        },
        body: JSON.stringify(toMovie(formValues)),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        setServerError(body.error || "Could not save the movie (" + response.status + ").");
        return;
      }
    } catch {
      setServerError("Could not reach the server.");
      return;
    }

    if (!isEditing) reset();
    onSave();
  };

  // ----- The form -----
  return (
    <section className={styles.card}>
      <h2>{isEditing ? "Edit movie" : "Add a movie"}</h2>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
        <label htmlFor="title">Title</label>
        <input id="title" type="text" {...register("title")} />
        {errors.title && <p className={styles.error}>{errors.title.message}</p>}

        <label htmlFor="actors">Actors (separate names with commas)</label>
        <input
          id="actors"
          type="text"
          placeholder="Keanu Reeves, Carrie-Anne Moss"
          {...register("actors")}
        />
        {errors.actors && <p className={styles.error}>{errors.actors.message}</p>}

        <label htmlFor="release_year">Release year</label>
        <input
          id="release_year"
          type="number"
          min="1888"
          max="2100"
          {...register("release_year")}
        />
        {errors.release_year && <p className={styles.error}>{errors.release_year.message}</p>}

        {serverError && <p className={styles.error}>{serverError}</p>}

        <div className={styles.buttons}>
          <button type="submit" className={styles.button} disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : isEditing ? "Save changes" : "Add movie"}
          </button>
          {onCancel && (
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
