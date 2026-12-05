
/*
 * Author: Ngor
 * Date: December 4, 2026
 * Description:
 * This file creates the homepage for the IMR website.
 * It uses temporary movie objects as input data.
 * It passes the movie data to the MovieList component.
 * It organizes the welcome section and movie collection.
 * The output is the main movie listing page.
 */

import MovieList from "../components/MovieList";

// Temporary movie data for frontend testing
const movies = [
  {
    id: 1,
    title: "Interstellar",
    actors: ["Matthew McConaughey", "Anne Hathaway"],
    release_year: 2014,
  },
  {
    id: 2,
    title: "Inception",
    actors: ["Leonardo DiCaprio", "Tom Hardy"],
    release_year: 2010,
  },
  {
    id: 3,
    title: "The Dark Knight",
    actors: ["Christian Bale", "Heath Ledger"],
    release_year: 2008,
  },
  {
    id: 4,
    title: "Black Panther",
    actors: ["Chadwick Boseman", "Michael B. Jordan"],
    release_year: 2018,
  },
  {
    id: 5,
    title: "The Matrix",
    actors: ["Keanu Reeves", "Laurence Fishburne"],
    release_year: 1999,
  },
];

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

      <MovieList movies={movies} />
    </>
  );
}
