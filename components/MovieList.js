
/*
 * Author: Ngor
 * Date: December 4, 2026
 * Description:
 * This component displays the movies available in the IMR portal.
 * It receives an array of movie objects as input.
 * It processes the array using the JavaScript map method.
 * Each movie is displayed with its title, actors and release year.
 * The output is a table containing the movie information.
 *
 * Updated by Zain Ahmed, December 4, 2026:
 * added the optional onEdit and onDelete props. When they are given (admins only),
 * each row gets Edit and Delete buttons in an extra Actions column.
 * deletingId greys out the Delete button of the movie being deleted.
 */

export default function MovieList({ movies = [], onEdit, onDelete, deletingId = null }) {
  const showActions = Boolean(onEdit || onDelete);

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
              {showActions && <th>Actions</th>}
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

                {/* Admin buttons */}
                {showActions && (
                  <td className="action-cell">
                    {onEdit && (
                      <button
                        type="button"
                        className="action-button"
                        onClick={() => onEdit(movie)}
                      >
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        className="action-button delete-button"
                        onClick={() => onDelete(movie)}
                        disabled={deletingId === movie.id}
                      >
                        {deletingId === movie.id ? "Deleting..." : "Delete"}
                      </button>
                    )}
                  </td>
                )}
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
