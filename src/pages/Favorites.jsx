import React from "react";
import { useMoviesContext } from "../contexts/MoviesContext";
import MovieCards from "../components/MovieCards";

function Favorites() {
  const { favorites } = useMoviesContext();

  if (favorites.length > 0) {
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4 text-center font-mono">Your Favorites</h1>
        <div className="grid grid-cols-5 gap-4">
          {favorites.map((movie) => (
            <MovieCards movie={movie} key={movie.imdbID} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="text-center font-medium mt-5 border mx-auto max-w-max px-5 py-3 bg-black/75">
      <h2 className="font-bold text-2xl text-red-700">No Favorite Movie List</h2>
      <p className="text-gray-500">
        Start adding movies to your favorites and they will appear here.
      </p>
    </div>
  );
}

export default Favorites;
