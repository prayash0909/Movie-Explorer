const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
export const BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/original";

const fetchData = async (endpoint, params = {}) => {
  if (!API_KEY) {
    throw new Error("TMDB API key is missing. Check your .env file.");
  }

  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    ...Object.fromEntries(
      Object.entries(params).map(([key, value]) => [key, String(value)]),
    ),
  });

  const response = await fetch(
    `${BASE_URL}${endpoint}?${searchParams.toString()}`,
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.status_message || "TMDB request failed.");
  }

  return data;
};

export const fetchMovies = async (endpoint, page = 1) => {
  const data = await fetchData(endpoint, { page });
  return data.results || [];
};

export const getTrendingMovies = (page = 1) =>
  fetchMovies("/trending/movie/week", page);

export const getPopularMovies = (page = 1) =>
  fetchMovies("/movie/popular", page);

export const searchMovies = async (query) => {
  const data = await fetchData("/search/movie", { query });
  return data.results || [];
};

export const getMovieDetails = (movieId) => fetchData(`/movie/${movieId}`);

export const getMovieCredits = (movieId) =>
  fetchData(`/movie/${movieId}/credits`);

export const getMovieVideos = (movieId) =>
  fetchData(`/movie/${movieId}/videos`);
