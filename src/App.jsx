import "./App.css";
import Favourites from "./pages/Favourites.jsx";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import { MovieProvider } from "./context/MovieContext";
import NavBar from "./MovieCard/Navbar.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";

function App() {

  return (
    <MovieProvider>
      <NavBar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favourite" element={<Favourites />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </div>
    </MovieProvider>
  );
}

export default App;