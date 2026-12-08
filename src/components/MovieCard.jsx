import { Link } from "react-router-dom";
import { IMAGE_BASE_URL } from "../services/tmdb";
import { useFavorites } from "../context/useFavorites";

function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  return (
    <div className="relative min-w-[180px] max-w-[180px] shrink-0 overflow-hidden rounded-xl bg-zinc-900 transition duration-300 hover:scale-105">
      <Link to={`/movie/${movie.id}`} className="block">
        <div className="relative">
          <img
            src={
              movie.poster_path
                ? `${IMAGE_BASE_URL}${movie.poster_path}`
                : "https://placehold.co/300x450?text=No+Poster"
            }
            alt={movie.title}
            className="h-[270px] w-full object-cover object-top"
            loading="lazy"
          />

          <span className="absolute right-2 top-2 rounded-lg bg-black/80 px-2 py-1 text-xs font-bold text-yellow-400">
            ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
          </span>
        </div>

        <div className="p-3">
          <h3 className="truncate font-semibold text-white">{movie.title}</h3>

          <p className="mt-1 text-xs text-gray-400">
            {movie.release_date?.slice(0, 4) || "Release date unavailable"}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleFavorite(movie)}
        aria-label={favorite ? "Remove from favourites" : "Add to favourites"}
        aria-pressed={favorite}
        className="absolute left-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-xl transition hover:scale-110"
      >
        {favorite ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default MovieCard;
