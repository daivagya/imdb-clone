import { useState } from "react";
import { useMoviesData } from "../context/MoviesDataContext"; // adjust import path!
import { useNavigate } from "react-router-dom";

const SearchMovie = () => {
  const [movie, setMovie] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  // Access all movie arrays from context
  const { popularMovies, topRatedMovies, upcomingMovies } = useMoviesData();

  // Combine and de-duplicate movies by id
  const allMoviesMap = new Map();
  [...popularMovies, ...topRatedMovies, ...upcomingMovies].forEach((item) => {
    if (!allMoviesMap.has(item.id)) {
      allMoviesMap.set(item.id, item);
    }
  });
  const allMovies = Array.from(allMoviesMap.values());

  console.log("==========", allMovies);
  // Real time filtered movies, matching titles that start with query
  const filtered =
    movie.trim().length === 0
      ? []
      : allMovies
          .filter((m) =>
            m.title.toLowerCase().startsWith(movie.trim().toLowerCase())
          )
          .slice(0, 7); // Show at most 7 suggestions

  console.log("FFFFFFFFF:", filtered);
  // Handler for selecting a suggestion
  const handleSelect = (title) => {
    setMovie(title);
    setShowSuggestions(false);
  };

  const handleNavigate = () => {
    filtered.map((m) => {
      if (m.title === movie) {
        navigate(`/movie-details/${m.id}`, { state: { movie: m } });
      }
    });
  };

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex bg-white/40 py-2 px-4 md:py-3 md:px-5 rounded-full xl:min-w-xl">
        <input
          className="outline-none flex-1 bg-transparent"
          type="text"
          placeholder="Search Movie"
          value={movie}
          onChange={(e) => {
            setMovie(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)} // Delay for click
        />
        <button className="cursor-pointer" onClick={() => handleNavigate()}>
          Search
        </button>
      </div>
      {/* Suggestions List */}
      {showSuggestions && filtered.length > 0 && (
        <ul className="absolute z-50 left-0 right-0 mt-1 bg-white/70 rounded shadow-lg max-h-60 overflow-y-auto border border-gray-200">
          {filtered.map((m) => (
            <li
              key={m.id}
              className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-black"
              onMouseDown={() => handleSelect(m.title)}
            >
              <div className="font-semibold">{m.title}</div>
            </li>
          ))}
        </ul>
      )}

      {/* If no matches */}
      {showSuggestions && movie.trim().length > 0 && filtered.length === 0 && (
        <div className="absolute z-40 left-0 right-0 mt-1 bg-white/40 rounded shadow py-2 text-center text-gray-400">
          No results found.
        </div>
      )}
    </div>
  );
};

export default SearchMovie;
