
import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import MovieDetails from "./MovieDetails";

const Home = () => {
  const [movieName, setMovieName] = useState("");
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function searchMovie(e) {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setMovie(null);

      const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(movieName)}`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "True") {
        setMovie(data.Search);
      } else {
        setError(data.Error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie Search App</h1>

      <form onSubmit={searchMovie}>
        <input
          type="search"
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
          placeholder="Enter movie name"
          required
        />

        <button type="submit">Search</button>
      </form>

      {loading && <h3>Loading...</h3>}
      {error && <h3>{error}</h3>}

      <div className="movie-container">
        {movie &&
          movie.map((m) => (
            <div
              className="movie-card"
              key={m.imdbID}
              onClick={() => navigate(`/movie/${m.imdbID}`)}
              style={{ cursor: "pointer" }}
            >
              <img
                src={m.Poster !== "N/A" ? m.Poster : ""}
                alt={m.Title}
              />
              <h2>{m.Title}</h2>
              <p>Year: {m.Year}</p>
              <p>Type: {m.Type}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
    </Routes>
  );
};

export default App;
