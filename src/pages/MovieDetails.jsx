import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/api";
import "../css/MovieDetails.css";
import { useMovieContext } from "../context/MovieContext"
const IMG = "https://image.tmdb.org/t/p/original";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const { loading, setLoading, error, setError } = useMovieContext();

  if (!id) {
    return <div>Invalid movie ID</div>;
  }

  useEffect(() => {
    async function fetchMovie() {
      setLoading(true);
      setError(null);

      try {
        const data = await getMovieDetails(id);
        setMovie(data);

        const trailer = data.videos?.results?.find(
          (v) => v.type === "Trailer"
        );
        if (trailer) setTrailerKey(trailer.key);
      } catch (err) {
        console.error(err);
        setError("Failed to load movie details.");
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [id, setLoading]);

  if (loading) {
    return (
      <div className="loading-backdrop">
        <div className="loading-image">
          <img src="/clapperboard.png" alt="Loading" />
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!movie) return null;

  return (
    <div className="movie-details">
      <div
        className="backdrop"
        style={{
          backgroundImage: `url(${IMG}${movie.backdrop_path})`,
        }}
      />

      <div className="details-content fade-in">
        <img
          className="poster"
          src={`${IMG}${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="info">
          <h1>{movie.title}</h1>

          <p className="meta">
            {movie.release_date} • {movie.runtime} min • ⭐{" "}
            {movie.vote_average.toFixed(1)}
          </p>

          <p className="genres">
            {movie.genres.map((g) => g.name).join(", ")}
          </p>

          <p className="overview">{movie.overview}</p>

          <div className="stats">
            <p>
              <strong>Production:</strong>{" "}
              {movie.production_companies[0]?.name}
            </p>
            <p>
              <strong>Budget:</strong> $
              {movie.budget.toLocaleString()}
            </p>
            <p>
              <strong>Revenue:</strong> $
              {movie.revenue.toLocaleString()}
            </p>
          </div>

          {trailerKey && (
            <button
              onClick={() => setShowTrailer(true)}
              className="movie-watch"
            >
              ▶ Watch Trailer
            </button>
          )}
        </div>
      </div>

      <section className="cast-section">
        <h2>Top Cast</h2>
        <div className="cast-list">
          {movie.credits.cast.slice(0, 9).map((actor) => (
            <div className="cast-card" key={actor.id}>
              <img
                src={`${IMG}${actor.profile_path}`}
                alt={actor.name}
              />
              <p>{actor.name}</p>
            </div>
          ))}
        </div>
      </section>

      {showTrailer && (
        <div className="modal" onClick={() => setShowTrailer(false)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}`}
              allowFullScreen
              title="Movie Trailer"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetails;
