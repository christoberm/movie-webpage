import React from "react";
import { useMoviesContext } from "../contexts/MoviesContext";

function MovieCards({ movie }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useMoviesContext();
  const favorite = isFavorite(movie.imdbID);

  const onFavoriteClick = (e) => {
    e.preventDefault();
    if (favorite) removeFromFavorites(movie.imdbID);
    else addToFavorites(movie);
  };

  return (
    <div className="flex flex-col bg-black mt-6 ml-6 text-white gap-4 w-50 cursor-pointer rounded-2xl">
      <div className="relative w-50 h-60 cursor-pointer">
        <img
          className="w-50 h-65 cursor-pointer object-cover"
          src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
          alt={movie.Title}
        />
        <button
          className="absolute top-2 right-2 cursor-pointer text-xl"
          onClick={onFavoriteClick}
        >
          {favorite ? "❤️" : "🤍"}
        </button>
      </div>
      <div className="pt-5 text-center font-mono">
        <h3 className="text-m px-2">{movie.Title}</h3>
        <h2 className="text-gray-400">{movie.Year}</h2>
      </div>
    </div>
  );
}

export default MovieCards;
