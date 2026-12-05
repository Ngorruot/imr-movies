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
 */

import { useContext, useEffect, useState } from "react";
import MovieList from "./MovieList";
import { AuthContext } from "./AuthProvider";
import styles from "./MovieCollection.module.css";

export default function MovieCollection() {
  const { isAdmin } = useContext(AuthContext);

  // ----- State -----
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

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

  // ----- Output -----
  return (
    <>
      {isAdmin && (
        <p className={styles.message}>Admin mode: you can add, edit and delete movies.</p>
      )}

      {isLoading && <p className={styles.message}>Loading movies...</p>}
      {errorMessage && <p className={`${styles.message} ${styles.error}`}>{errorMessage}</p>}

      {!isLoading && !errorMessage && <MovieList movies={movies} />}
    </>
  );
}
