import { useParams } from "react-router-dom";
import Card from "../components/CardCustom";
import { useMoviesData } from "../context/MoviesDataContext";
const MoviesList = () => {
  console.log("MOVIES LIST");
  const { popularMovies, topRatedMovies,upcomingMovies,addToWatchlist } = useMoviesData();
  const { type } = useParams();
  console.log("-----------------------type------", type);
  const movies =
    type === "popular"
      ? popularMovies
      : type === "top_rated"
      ? topRatedMovies
      : upcomingMovies;

  return (
    <div className="px-4 py-18">
      <h2 className="text-3xl font-semibold mb-4 text-white py-5">
        {type === "popular"
          ? "Popular Movies"
          : type === "top_rated"
          ? "Top Rated Movies"
          : "Upcoming Movies"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-4 gap-y-15">
        {movies.map((movie) => (
          <div key={movie.id} className="flex flex-col gap-3 items-center">
            <Card key={movie.id} movie={movie} />
            <button
              onClick={() => addToWatchlist(movie)}
              className="rounded-sm text-center text-red-700 px-4 py-2 md:px-5 md:py-2 lg:px-6 lg:py-3 border border-red-500/30"
            >
              Add to watchlist
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoviesList;
