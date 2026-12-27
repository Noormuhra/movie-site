import { useNavigate } from "react-router";

function RandomMovieButton({ movies }) {
  const navigate = useNavigate();

  function openRandomMovie() {
    const index = Math.floor(Math.random() * movies.length);
    const movie = movies[index];
    navigate(`/movies/${movie.id}`);
  }

  return (
    <button className="btn btn--active" onClick={openRandomMovie}>
      🎲 סרט אקראי
    </button>
  );
}

export default RandomMovieButton;