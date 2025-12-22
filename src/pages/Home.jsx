import Card from "../MovieCard/Card";
import "../css/Home.css";
import { useState, useEffect } from "react";
import { getPopularMovies, searchMovies } from "../services/api";
import { useMovieContext } from "../context/MovieContext"

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const { loading, setLoading, error, setError } = useMovieContext();

  useEffect(() => {
    const loadPopularMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim() || loading) return;

    setLoading(true);
    setError(null);

    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
    } catch (err) {
      setError("Failed to load movies...");
    } finally {
      setLoading(false);
    }

    setSearchQuery("");
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search a movie..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading-backdrop">
          <div className="loading-image">
            <img src="clapperboard.png" alt="Loading" />
          </div>
        </div>
      ) : (
        <>
          {movies.length === 0 && !error ? (
                <div className="search-empty">
                    <h2>No Movies found</h2>
                    <p>Please try another search.</p>
                </div>
          ) : (
            <div className="movies-grid">
              {movies.map((movie) => (
                <Card movie={movie} key={movie.id} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Home;
