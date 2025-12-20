import "../css/Favourites.css";
import { useMovieContext } from "../context/MovieContext";
import Card from "../MovieCard/Card";

function Favourites() {
  const { favorites } = useMovieContext();


  return (
    <div id="favorites">
      {favorites.length > 0 ? (
        <div className="favorites">
          <h2>Your Favorites</h2>
          <div className="movies-grid">
            {favorites.map((movie) => (
              <Card movie={movie} key={movie.id} />
            ))}
          </div>
        </div>
      ) : (
        <div className="favorites-empty">
          <h2>No Favorite Movies Yet</h2>
          <p>Start adding movies to your favorites and they will appear here!</p>
        </div>
      )}

    </div>


  );

}

export default Favourites;