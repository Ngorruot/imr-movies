
/*
 * Author: Ngor
 * Date: December 4, 2026
 * Description:
 * This file creates the homepage for the IMR website.
 * It uses the movies stored in the Supabase database as input data.
 * It shows them through the MovieCollection component.
 * It organizes the welcome section and movie collection.
 * The output is the main movie listing page.
 *
 * Updated by kwan, December 4, 2026:
 * replaced the temporary movie array with live data from Supabase.
 */

import MovieCollection from "../components/MovieCollection";

// Homepage component
export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="hero-label">INTERNET MOVIES RENTAL</p>
        <h1>Movie Management Portal</h1>
        <p>Browse and manage the IMR movie collection.</p>
        <a href="#movies" className="hero-button">
          Browse Movies
        </a>
      </section>

      <MovieCollection />
    </>
  );
}
