
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TrailerPlayer from "./components/TrailerPlayer";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovieDetails() {
      try {
        const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
        );

        const data = await res.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error);
        }
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    getMovieDetails();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="details-container">
      <button onClick={() => navigate("/")}>Back to Home</button>

      {movie && (
        <div className="details-card">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/300x450?text=No+Poster"
            }
            alt={movie.Title}
          />

          <div>
            <h1>{movie.Title}</h1>
            <p>Year: {movie.Year}</p>
            <p>Genre: {movie.Genre}</p>
            <p>Director: {movie.Director}</p>
            <p>Actors: {movie.Actors}</p>
            <p>IMDb Rating: {movie.imdbRating}</p>
            <p>Plot: {movie.Plot}</p>

            <TrailerPlayer movieTitle={movie.Title} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
