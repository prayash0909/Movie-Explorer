function HeroSection({ movie }) {
  if (!movie) return null;

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "";

  return (
    <section
      className="relative flex min-h-[620px] w-full items-center overflow-hidden bg-cover bg-no-repeat px-6 pb-16 pt-32 md:min-h-[700px] md:px-12"
      style={{
        backgroundImage: backdrop
          ? `linear-gradient(to right, #09090b 3%, rgba(9,9,11,0.85) 35%, rgba(9,9,11,0.25) 75%), linear-gradient(to top, #09090b, transparent 45%), url(${backdrop})`
          : "linear-gradient(to right, #09090b, #27272a)",
        backgroundPosition: "center top",
      }}
    >
      <div className="relative z-10 w-full max-w-2xl">
        <span className="mb-5 inline-block rounded-full bg-red-600/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-red-400">
          Featured Movie
        </span>

        <h1 className="mb-5 text-4xl font-extrabold leading-tight text-white md:text-6xl">
          {movie.title}
        </h1>

        <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-gray-300">
          <span className="text-yellow-400">
            ⭐ {movie.vote_average?.toFixed(1)}/10
          </span>

          <span>
            {movie.release_date?.slice(0, 4) || "Release date unavailable"}
          </span>

          <span className="rounded border border-white/30 px-2 py-1">
            Movie
          </span>
        </div>

        <p className="mb-8 max-w-xl text-sm leading-7 text-gray-300 md:text-base">
          {movie.overview || "Discover this movie on Movie Explorer."}
        </p>

        <a
          href="#trending"
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-7 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          Explore Movies →
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
