import { Link } from "react-router";

function MovieNav({ movies, currentId }) {
  const index = movies.findIndex(movie => movie.id === currentId);
  const prev = movies[index - 1];
  const next = movies[index + 1];

  return (
    <nav className="movie-nav">
      {prev ? (
        <Link className="movie-nav__link" to={`/movies/${prev.id}`}>
          → הקודם: {prev.title}
        </Link>
      ) : (
        <span></span>
      )}

      {next && (
        <Link className="movie-nav__link" to={`/movies/${next.id}`}>
          הבא: {next.title} ←
        </Link>
      )}
    </nav>
  );
}

export default MovieNav;