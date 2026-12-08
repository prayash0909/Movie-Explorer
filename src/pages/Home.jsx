import { useCallback, useEffect, useRef, useState } from "react";

import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import MovieRow from "../components/MovieRow";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

import useDebounce from "../hooks/useDebounce";

import {
  getTrendingMovies,
  getPopularMovies,
  searchMovies,
} from "../services/tmdb";

function Home() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const sentinelRef = useRef(null);
  const loadingMoreRef = useRef(false);

  const debouncedQuery = useDebounce(searchQuery, 500);
  const isSearching = Boolean(searchQuery.trim());

  // Load initial movies
  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const [trendingMovies, popularMovies] = await Promise.all([
          getTrendingMovies(1),
          getPopularMovies(1),
        ]);

        setTrending(trendingMovies);
        setPopular(popularMovies);
      } catch (err) {
        console.error("Home page error:", err);
        setError(err.message || "Unable to load movies.");
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  // Search movies
  useEffect(() => {
    const query = debouncedQuery.trim();

    if (!query) {
      return;
    }

    let cancelled = false;

    const performSearch = async () => {
      try {
        setSearchLoading(true);
        setSearchError("");

        const results = await searchMovies(query);

        if (!cancelled) {
          setSearchResults(results);
        }
      } catch (err) {
        if (!cancelled) {
          setSearchError(err.message || "Unable to search movies.");
          setSearchResults([]);
        }
      } finally {
        if (!cancelled) {
          setSearchLoading(false);
        }
      }
    };

    performSearch();

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  // Load next page of Trending movies
  const loadMoreTrending = useCallback(async () => {
    if (loadingMoreRef.current || !hasMore || isSearching) {
      return;
    }

    loadingMoreRef.current = true;
    setLoadingMore(true);

    try {
      const nextPage = page + 1;
      const nextMovies = await getTrendingMovies(nextPage);

      if (nextMovies.length === 0) {
        setHasMore(false);
        return;
      }

      setTrending((current) => {
        const existingIds = new Set(current.map((movie) => movie.id));

        const newMovies = nextMovies.filter(
          (movie) => !existingIds.has(movie.id),
        );

        return [...current, ...newMovies];
      });

      setPage(nextPage);
    } catch (err) {
      console.error("Unable to load more movies:", err);
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  }, [page, hasMore, isSearching]);

  // Detect when user reaches the bottom of Trending grid
  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || isSearching || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMoreTrending();
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [isSearching, hasMore, loadMoreTrending]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <p className="animate-pulse text-xl">Loading Movie Explorer...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-center text-white">
        <div>
          <h2 className="mb-3 text-2xl font-bold text-red-400">
            Something went wrong
          </h2>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-zinc-950">
      <Navbar />

      <HeroSection movie={trending[0]} />

      <main className="w-full px-5 py-12 md:px-10 lg:px-12">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {isSearching ? (
          <section className="min-h-[250px]">
            <h2 className="mb-6 text-2xl font-bold text-white">
              Search Results: {searchQuery}
            </h2>

            {searchLoading && (
              <p className="text-gray-400">Searching movies...</p>
            )}

            {searchError && <p className="text-red-400">{searchError}</p>}

            {!searchLoading &&
              !searchError &&
              debouncedQuery.trim() === searchQuery.trim() &&
              searchResults.length === 0 && (
                <p className="text-gray-400">
                  No movies found. Try another movie name.
                </p>
              )}

            {searchResults.length > 0 &&
              debouncedQuery.trim() === searchQuery.trim() && (
                <MovieRow title="🎬 Movies Found" movies={searchResults} />
              )}
          </section>
        ) : (
          <>
            {/* Trending Movies Grid */}
            <section id="trending" className="mb-12 scroll-mt-24">
              <h2 className="mb-6 text-2xl font-bold text-white">
                🔥 Trending Movies
              </h2>

              <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] justify-items-center gap-6">
                {trending.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>

            {/* Infinite Scroll Sentinel */}
            <div
              ref={sentinelRef}
              className="flex min-h-20 items-center justify-center"
            >
              {loadingMore && (
                <p className="animate-pulse text-gray-400">
                  Loading more movies...
                </p>
              )}

              {!hasMore && (
                <p className="text-sm text-gray-500">
                  You have reached the end.
                </p>
              )}
            </div>

            {/* Popular Movies */}
            <MovieRow id="popular" title="⭐ Popular Movies" movies={popular} />
          </>
        )}
      </main>

      <footer className="w-full border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        <p>© 2026 Movie Explorer. Built with React and TMDB API.</p>

        <p className="mt-2">
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
      </footer>
    </div>
  );
}

export default Home;
