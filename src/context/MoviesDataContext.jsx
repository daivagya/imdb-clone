import { createContext, useState, useEffect, useContext } from "react";

const moviesDataContext = createContext();

export const useMoviesData = () => {
  return useContext(moviesDataContext);
};

const MoviesDataProvider = ({ children }) => {
  const [watchlist, setMyWatchList] = useState(() => {
    try {
      const item = localStorage.getItem("watchlist");
      return item ? JSON.parse(item) : [];
    } catch (e) {
      console.error("Failed to parse watchlist:", e);
      return [];
    }
  });

  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  const addToWatchlist = (movie) => {
    const exists = watchlist.find((m) => m.id === movie.id);
    if (!exists) {
      const updatedWatchlist = [...watchlist, movie];
      setMyWatchList(updatedWatchlist);
    }
  };

  const removeFromWatchlist = (id) => {
    const updatedWatchlist = watchlist.filter((movie) => movie.id !== id);
    setMyWatchList(updatedWatchlist);
  };

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  },[watchlist]);

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/movie/popular?api_key=a3ae153b89393222650e9ca5fbeae782"
    )
      .then((response) => response.json())
      .then((data) => {
        setPopularMovies(data.results); // Important: Update the state
      })
      .catch((err) => console.log(err));

    fetch(
      "https://api.themoviedb.org/3/movie/top_rated?api_key=a3ae153b89393222650e9ca5fbeae782"
    )
      .then((response) => response.json())
      .then((data) => {
        setTopRatedMovies(data.results); // Important: Update the state
      })
      .catch((err) => console.log(err));

    fetch(
      "https://api.themoviedb.org/3/movie/upcoming?api_key=a3ae153b89393222650e9ca5fbeae782"
    )
      .then((response) => response.json())
      .then((data) => {
        setUpcomingMovies(data.results); // Important: Update the state
      })
      .catch((err) => console.log(err));
  }, []);

  const values = { popularMovies, topRatedMovies, upcomingMovies, watchlist, addToWatchlist, removeFromWatchlist};

  return (
    <moviesDataContext.Provider value={values}>
      {children}
    </moviesDataContext.Provider>
  );
};

export default MoviesDataProvider;
