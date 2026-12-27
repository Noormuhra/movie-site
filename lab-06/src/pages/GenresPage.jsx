import { Link } from "react-router";

function GenresPage({ movies }) {
  const firstMovies = movies.filter(movie =>
    movies.find(other => other.genre === movie.genre) === movie
  );

  const genres = firstMovies.map(movie => movie.genre);

  return (
    <>
      <section className="page__intro">
        <h1>ז'אנרים</h1>
        <p>בחרו ז'אנר וראו את כל הסרטים שלו.</p>
      </section>

      <div className="genres-grid">
        {genres.map(genre => {
          const count = movies.filter(movie => movie.genre === genre).length;

          return (
            <Link className="genre-tile" key={genre} to={`/genres/${genre}`}>
              <span className="genre-tile__name">{genre}</span>
              <span className="genre-tile__count">
                {count === 1 ? "סרט אחד" : `${count} סרטים`}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default GenresPage;