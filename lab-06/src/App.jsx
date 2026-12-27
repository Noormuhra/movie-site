import { useState } from "react";
import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import MoviePage from "./pages/MoviePage.jsx";
import ActorsPage from "./pages/ActorsPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import GenresPage from "./pages/GenresPage.jsx";
import GenrePage from "./pages/GenrePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { movies } from "./data/movies.js";

function App() {
  const [movieList, setMovieList] = useState(movies);

  function addMovie(movie) {
    setMovieList([...movieList, movie]);
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage movies={movieList} onAdd={addMovie} />} />
        <Route path="/movies/:id" element={<MoviePage movies={movieList} />} />
        <Route path="/actors" element={<ActorsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/genres" element={<GenresPage movies={movieList} />} />
        <Route path="/genres/:name" element={<GenrePage movies={movieList} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;