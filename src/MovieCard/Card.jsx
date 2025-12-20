import '../css/Card.css'
import { useMovieContext } from "../context/MovieContext"
import { useNavigate } from 'react-router-dom'  

function Component({movie}){

    const navigate = useNavigate();

  if (!movie || !movie.id) return null;

    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const favorite = isFavorite(movie.id)

    function onFavoriteClick(e) {
        e.preventDefault()
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }


    return(
        <>
            <div className='movie-card' >
                <div className="movie-poster" >
                    <img onClick={()=> navigate(`/movie/${movie.id}`)} src={`https://image.tmdb.org/t/p/w500${movie.poster_path}` } alt="Movie" />
                    <div className="over-lay">
                        <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                            ♥
                        </button>
                    </div>
                </div>
                <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.release_date?.split("-")[0]}</p>
                </div>
            </div>
        </>
    )
}

export default Component;