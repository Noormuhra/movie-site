import { NavLink } from "react-router";

function GenresNav({ movies }) {
  const genres = [];

  movies.forEach(movie => {
    if (!genres.includes(movie.genre)) {
      genres.push(movie.genre);
    }
  });

  return (
    <nav className="genres-nav">
      {genres.map(genre => (
        <NavLink
          key={genre}
          className="btn"
          to={`/genres/${genre}`}
        >
          {genre}
        </NavLink>
      ))}
    </nav>
  );
}

export default GenresNav;