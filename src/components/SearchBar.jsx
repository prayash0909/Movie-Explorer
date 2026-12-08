function SearchBar({ value, onChange }) {
  return (
    <div className="mx-auto mb-10 w-full max-w-2xl">
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-zinc-900 px-5 py-4 transition focus-within:border-red-500">
        <span className="text-xl">🔍</span>

        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search your favourite movies..."
          className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
          aria-label="Search movies"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-gray-400 transition hover:text-white"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
