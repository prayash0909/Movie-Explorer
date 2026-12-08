import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFavorites } from "../context/useFavorites";

function Navbar() {
  const { favorites } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (sectionId) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-zinc-950/95 px-5 py-4 backdrop-blur-xl md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-xl font-extrabold tracking-tight text-red-500 md:text-2xl"
        >
          MOVIE<span className="text-white">EXPLORER</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 text-sm font-medium text-gray-300 md:flex">
          <Link to="/" className="transition hover:text-red-400">
            Home
          </Link>

          <button
            onClick={() => scrollToSection("trending")}
            className="transition hover:text-red-400"
          >
            Trending
          </button>

          <button
            onClick={() => scrollToSection("popular")}
            className="transition hover:text-red-400"
          >
            Popular
          </button>

          <Link to="/favorites" className="transition hover:text-red-400">
            ❤️ Favourites ({favorites.length})
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-2xl text-white transition hover:bg-white/10 md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Explore Button */}
        <button
          onClick={() => scrollToSection("trending")}
          className="hidden rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700 md:block"
        >
          Explore
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mt-4 flex flex-col gap-1 border-t border-white/10 pt-4 text-sm font-medium text-gray-300 md:hidden">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-4 py-3 transition hover:bg-white/10 hover:text-red-400"
          >
            Home
          </Link>

          <button
            onClick={() => scrollToSection("trending")}
            className="rounded-lg px-4 py-3 text-left transition hover:bg-white/10 hover:text-red-400"
          >
            Trending
          </button>

          <button
            onClick={() => scrollToSection("popular")}
            className="rounded-lg px-4 py-3 text-left transition hover:bg-white/10 hover:text-red-400"
          >
            Popular
          </button>

          <Link
            to="/favorites"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-4 py-3 transition hover:bg-white/10 hover:text-red-400"
          >
            ❤️ Favourites ({favorites.length})
          </Link>

          <button
            onClick={() => scrollToSection("trending")}
            className="mt-2 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            Explore Movies
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
