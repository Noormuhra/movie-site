import { useState } from "react";
import { Link } from "react-router";
import "./MovieCard.css";

function MovieCard({ id, title, year, duration, genre, rating, poster, available, cast }) {
  const [liked, setLiked] = useState(false);

  function handleLike() {
    setLiked(!liked);
  }

  return (
    <article className="movie-card">
      <div className="movie-card__poster">
        <Link className="movie-card__poster-link" to={`/movies/${id}`}>
          <img src={poster} alt={title} />
        </Link>
        {available && <span className="movie-card__badge">זמין לצפייה</span>}
        <button className="movie-card__like" onClick={handleLike}>
          {liked ? "♥" : "♡"}
        </button>
      </div>
      <div className="movie-card__body">
        <h3 className="movie-card__title">
          <Link to={`/movies/${id}`}>{title}</Link>
        </h3>
        <p className="movie-card__meta">
          {year} · {duration} דק׳
        </p>
        {cast && <p className="movie-card__cast">משחקים: {cast}</p>}
        <div className="movie-card__footer">
          <Link className="movie-card__genre" to={`/genres/${genre}`}>
            {genre}
          </Link>
          <span className="movie-card__rating">★ {rating}</span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;