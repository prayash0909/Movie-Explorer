import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { useFavorites } from "../context/useFavorites";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen overflow-x-hidden bg-zinc-950 text-white">
      <Navbar />

      <main className="mx-auto min-h-screen w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 md:px-12">
        {/* Page Header */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              <span className="text-red-500">♥</span> My Favourites
            </h1>

            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Your saved movies: {favorites.length}
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex w-fit items-center justify-center rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold transition hover:bg-red-700"
          >
            ← Explore Movies
          </Link>
        </div>

        {/* Favourite Movies */}
        {favorites.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-zinc-900/50 px-5 text-center">
            <p className="mb-4 text-6xl">💔</p>

            <h2 className="text-2xl font-bold">No favourites yet</h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-400">
              You haven't saved any movies yet. Explore movies and tap the heart
              icon to add them to your favourites.
            </p>

            <Link
              to="/"
              className="mt-7 rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
            >
              Discover Movies
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-xl font-bold sm:text-2xl">
                Saved Collection
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Your favourite movies in one place.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:justify-start sm:gap-6">
              {favorites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-gray-500 sm:text-sm">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    </div>
  );
}

export default Favorites;
