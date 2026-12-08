import MovieCard from "./MovieCard";

function MovieRow({ title, movies, id }) {
  return (
    <section id={id} className="mb-12 scroll-mt-24">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="border-l-4 border-red-500 pl-4 text-2xl font-bold text-white">
          {title}
        </h2>

        <span className="text-xs text-gray-500">{movies.length} Movies</span>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-5">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default MovieRow;
