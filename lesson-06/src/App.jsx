import { useState } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import ActorsPage from "./pages/ActorsPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import { movies } from "./data/movies.js";

function App() {
  const [movieList, setMovieList] = useState(movies);

  function addMovie(movie) {
    setMovieList([...movieList, movie]);
  }

  return (
    <>
      <Header />
      <main className="page container">
        <Routes>
          <Route path="/" element={<HomePage movies={movieList} onAdd={addMovie} />} />
          <Route path="/actors" element={<ActorsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;