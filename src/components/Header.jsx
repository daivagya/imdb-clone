import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import bookmark from "../assets/bookmark.png";
import tick from "../assets/tick.svg";
import FormSwitchHandler from "./FormSwitchHandler"; // ✅ new wrapper component
import { useMoviesData } from "../context/MoviesDataContext";
import SearchMovie from "./SearchMovie";
import { useState } from "react";
const Header = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSignUpButton, setShowSignUpButton] = useState(true);
  const { watchlist } = useMoviesData();

  return (
    <>
      {/* Header Navigation */}
      <header className="fixed top-0 w-full bg-black/50 backdrop-blur-md z-50">
        <nav className="flex items-center justify-between py-3 px-4 sm:px-10 text-white">
          {/* Logo */}
          <Link
            to="/"
            className="border border-red-500/50 rounded-sm overflow-hidden"
          >
            <img src={logo} alt="Logo" className="object-contain" />
          </Link>

          <div className="flex items-center gap-4">
            {/* Navigation Links */}
            <div className="hidden xl:flex gap-2">
              <SearchMovie />
              <div className="flex gap-4 items-center text-lg lg:text-xl">
                <Link to="/movies/popular" className="hover:text-red-400">Popular</Link>
                <Link to="/movies/top_rated" className="hover:text-red-400">Top Rated</Link>
                <Link to="/movies/upcoming" className="hover:text-red-400">Upcoming</Link>
              </div>
            </div>

            {/* Watchlist Icon */}
            <Link to="/watchlist" className="relative">
              <img src={bookmark} alt="Watchlist" className="w-10 h-10" />
              <img src={tick} alt="Tick" className="absolute top-2 right-2.5 w-5 h-5" />
              <div
                className={`absolute top-0 right-1 w-3 h-3 bg-red-600/80 rounded-full ${
                  watchlist.length === 0 ? "hidden" : ""
                }`}
              ></div>
            </Link>

            {/* Sign In Button or Avatar */}
            {showSignUpButton ? (
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-4 py-2 text-sm sm:text-lg rounded-md text-red-600 border border-red-500 hover:bg-red-500/10 transition-all"
              >
                Sign up
              </button>
            ) : (
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img
                  className="object-cover"
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  alt="User Avatar"
                />
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* Auth Modal */}
      {showAuthModal && (
        <FormSwitchHandler
          onClose={() => setShowAuthModal(false)}
          setShowSignUpButton={setShowSignUpButton}
        />
      )}
    </>
  );
};

export default Header;

