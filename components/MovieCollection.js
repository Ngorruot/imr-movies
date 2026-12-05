"use client";

/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This component loads the IMR movies and shows them in the MovieList table.
 * It takes no props; it asks the /api/movies route for the list when the page opens.
 * It shows a loading message while it waits, and the status code if the route answers an error.
 * It also tells admins they are in admin mode, since only admins may change movies.
 * The output is the MovieList table filled with real database data.
 *
 * Updated by Zain Ahmed, December 4, 2026:
 * admins now see the MovieForm (to add or edit a movie) and Edit and Delete buttons in the table.
 * Delete asks for confirmation, then calls DELETE /api/movies/[id] with the access token.
 * After any change the list reloads, so it always shows what is in the database.
 */

import { useContext, useEffect, useState } from "react";
import MovieList from "./MovieList";
import MovieForm from "./MovieForm";
import { AuthContext } from "./AuthProvider";
import styles from "./MovieCollection.module.css";

export default function MovieCollection() {
  const { session, isAdmin } = useContext(AuthContext);

  // ----- State -----
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadCount, setReloadCount] = useState(0);
  const [editingMovie, setEditingMovie] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [actionMessage, setActionMessage] = useState("");
  const [actionError, setActionError] = useState("");

  // ----- Ask the API route for the movies when the page opens, and after each reload -----
  useEffect(() => {
    let isActive = true;

    const loadMovies = async () => {
      try {
        const response = await fetch("/api/movies");
        if (!isActive) return;

        if (!response.ok) {
          setErrorMessage("Could not load movies (" + response.status + ").");
        } else {
          setMovies(await response.json());
          setErrorMessage("");
        }
      } catch {
        if (isActive) setErrorMessage("Could not reach the server.");
      }
      if (isActive) setIsLoading(false);
    };

    loadMovies();

    // Ignore a slow answer if the component has already gone away
    return () => {
      isActive = false;
    };
  }, [reloadCount]);

  // Call reloadMovies() after a movie is added, edited or deleted
  const reloadMovies = () => {
    setReloadCount((count) => count + 1);
  };

  // ----- Add or edit -----
  const handleEdit = (movie) => {
    setActionMessage("");
    setActionError("");
    setEditingMovie(movie);
    document.getElementById("movie-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSaved = () => {
    setActionError("");
    setActionMessage(editingMovie ? "Movie updated." : "Movie added.");
    setEditingMovie(null);
    reloadMovies();
  };

  // ----- Delete -----
  const handleDelete = async (movie) => {
    if (!window.confirm('Delete "' + movie.title + '"? This cannot be undone.')) return;
    if (!session) {
      setActionError("Your session has ended. Log in again.");
      return;
    }

    setActionMessage("");
    setActionError("");
    setDeletingId(movie.id);

    try {
      const response = await fetch("/api/movies/" + movie.id, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + session.access_token },
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        setActionError(body.error || "Could not delete the movie (" + response.status + ").");
      } else {
        setActionMessage('"' + movie.title + '" was deleted.');
        if (editingMovie && editingMovie.id === movie.id) setEditingMovie(null);
        reloadMovies();
      }
    } catch {
      setActionError("Could not reach the server.");
    }
    setDeletingId(null);
  };

  // ----- Output -----
  return (
    <>
      {isAdmin && (
        <p className={styles.message}>Admin mode: you can add, edit and delete movies.</p>
      )}

      {/* Add / edit form, admins only. The key resets the form when a different movie is picked. */}
      {isAdmin && (
        <div id="movie-form">
          <MovieForm
            key={editingMovie ? editingMovie.id : "new"}
            movie={editingMovie}
            onSave={handleSaved}
            onCancel={editingMovie ? () => setEditingMovie(null) : null}
          />
        </div>
      )}

      {actionMessage && <p className={styles.message}>{actionMessage}</p>}
      {actionError && <p className={`${styles.message} ${styles.error}`}>{actionError}</p>}

      {isLoading && <p className={styles.message}>Loading movies...</p>}
      {errorMessage && <p className={`${styles.message} ${styles.error}`}>{errorMessage}</p>}

      {!isLoading && !errorMessage && (
        <MovieList
          movies={movies}
          onEdit={isAdmin ? handleEdit : undefined}
          onDelete={isAdmin ? handleDelete : undefined}
          deletingId={deletingId}
        />
      )}
    </>
  );
}
