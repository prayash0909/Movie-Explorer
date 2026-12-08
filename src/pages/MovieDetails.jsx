import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  IMAGE_BASE_URL,
  BACKDROP_BASE_URL,
} from "../services/tmdb";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const [movieData, creditsData, videosData] = await Promise.all([
          getMovieDetails(id),
          getMovieCredits(id),
          getMovieVideos(id),
        ]);

        if (cancelled) return;

        setMovie(movieData);
        setCast(creditsData.cast?.slice(0, 12) || []);

        const trailerVideo =
          videosData.results?.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official,
          ) ||
          videosData.results?.find(
            (video) => video.site === "YouTube" && video.type === "Trailer",
          );

        setTrailer(trailerVideo || null);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load movie details.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDetails();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-5 text-center text-white">
        <p className="animate-pulse text-lg md:text-xl">
          Loading movie details...
        </p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-zinc-950 px-5 text-center text-white">
        <p className="text-red-400">{error || "Movie not found."}</p>

        <Link
          to="/"
          className="rounded-lg bg-red-600 px-5 py-3 font-semibold transition hover:bg-red-700"
        >
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-zinc-950 text-white">
      {/* Movie Hero */}
      <section
        className="relative flex min-h-[650px] items-end bg-cover bg-center px-5 pb-12 pt-28 sm:px-8 md:min-h-[600px] md:px-12 md:pb-16"
        style={{
          backgroundImage: movie.backdrop_path
            ? `linear-gradient(to top, #09090b 5%, rgba(9,9,11,0.65) 60%, rgba(9,9,11,0.3)), url(${BACKDROP_BASE_URL}${movie.backdrop_path})`
            : "linear-gradient(to right, #18181b, #09090b)",
        }}
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-4 py-2 text-sm transition hover:bg-white/20"
          >
            ← Back to Home
          </Link>

          <div className="flex flex-col items-start gap-7 sm:flex-row sm:items-end md:gap-10">
            {/* Movie Poster */}
            {movie.poster_path && (
              <img
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title}
                className="w-36 shrink-0 rounded-xl shadow-2xl sm:w-44 md:w-56"
              />
            )}

            {/* Movie Information */}
            <div className="max-w-3xl">
              <h1 className="mb-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                {movie.title}
              </h1>

              <div className="mb-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-300">
                <span className="font-semibold text-yellow-400">
                  ⭐ {movie.vote_average?.toFixed(1) || "N/A"}/10
                </span>

                <span>
                  📅 {movie.release_date || "Release date unavailable"}
                </span>

                <span>
                  ⏱️{" "}
                  {movie.runtime
                    ? `${movie.runtime} min`
                    : "Runtime unavailable"}
                </span>
              </div>

              {/* Genres */}
              <div className="mb-5 flex flex-wrap gap-2">
                {movie.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-full border border-white/20 px-3 py-1 text-xs text-gray-300"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              {/* Overview */}
              <h2 className="mb-2 text-lg font-bold sm:text-xl">Overview</h2>

              <p className="max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                {movie.overview || "No overview available."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="w-full px-4 py-10 sm:px-6 md:px-10 md:py-14">
        {/* Top Cast */}
        <section>
          <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Top Cast</h2>

          {cast.length > 0 ? (
            <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4 sm:gap-5">
              {cast.map((person) => (
                <div
                  key={person.cast_id || person.credit_id}
                  className="overflow-hidden rounded-xl bg-zinc-900 transition duration-300 hover:-translate-y-1 hover:bg-zinc-800"
                >
                  <img
                    src={
                      person.profile_path
                        ? `${IMAGE_BASE_URL}${person.profile_path}`
                        : "https://placehold.co/300x450?text=No+Photo"
                    }
                    alt={person.name}
                    loading="lazy"
                    className="h-52 w-full object-cover object-top sm:h-60"
                  />

                  <div className="p-3">
                    <h3 className="truncate text-sm font-semibold sm:text-base">
                      {person.name}
                    </h3>

                    <p className="mt-1 truncate text-xs text-gray-400">
                      {person.character || "Cast"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400">Cast information unavailable.</p>
          )}
        </section>

        {/* Official Trailer */}
        <section className="mt-14 sm:mt-16">
          <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
            Official Trailer
          </h2>

          {trailer ? (
            <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-xl">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title={`${movie.title} Official Trailer`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <p className="rounded-xl bg-zinc-900 p-5 text-sm text-gray-400 sm:text-base">
              No YouTube trailer available for this movie.
            </p>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-gray-500 sm:text-sm">
        <p>
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
      </footer>
    </div>
  );
}

export default MovieDetails;
