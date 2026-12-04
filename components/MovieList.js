
/*
 * Author: Ngor
 * Date: December 4, 2026
 * Description:
 * This component displays the movies available in the IMR portal.
 * It receives an array of movie objects as input.
 * It processes the array using the JavaScript map method.
 * Each movie is displayed with its title, actors and release year.
 * The output is a table containing the movie information.
 */

export default function MovieList({ movies = [] }) {
  return (
    <section className="movie-section" id="movies">

      <h2>Movie Collection</h2>
      <p>Browse the IMR movie database.</p>

      {/* Movie information table */}
      <div className="table-container">
        <table className="movie-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Actors</th>
              <th>Release Year</th>
            </tr>
          </thead>

          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id}>
                <td>{movie.title}</td>
                <td>
                  {Array.isArray(movie.actors)
                    ? movie.actors.join(", ")
                    : movie.actors}
                </td>
                <td>{movie.release_year}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {movies.length === 0 && (
          <p>No movies available.</p>
        )}
      </div>

    </section>
  );
}
