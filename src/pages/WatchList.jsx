import { use } from "react";
import Card from "../components/CardCustom";
import { useMoviesData } from "../context/MoviesDataContext";
const WatchList = () => {
  const {watchlist,removeFromWatchlist} = useMoviesData(); 
  return watchlist.length > 0  ? (
    <div className="pt-20 px-10">
      <h2 className="text-2xl md:text-3xl lg:text-4xl text-white font-semibold mb-4">
        WatchList
      </h2>
      <div className="py-10 items-stretch flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory touch-pan-x cursor-grab active:cursor-grabbing scrollbar-thin user-select-none">
        {watchlist.map((movie) => (
          <div
            key={movie.id}
            className="px-2 transition-transform duration-300 snap-center flex-shrink-0 origin-center w-[160px] sm:w-[180px] md:w-[250px] lg:w-[300px] xl:w-[350px]"
          >
            <Card key={movie.id} movie={movie} />
            <button onClick={() => removeFromWatchlist(movie.id)} className="block mt-4  mx-auto px-4 py-2 md:py-2 lg:py-3 text-sm sm:text-lg rounded-md text-red-700 border border-red-500/20">Remove from watchlist</button>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center h-screen">
      <h2 className="text-2xl sm:text-3xl text-center md:text-5xl text-white px-5 ">Oops, No Items in your watchlist!</h2>
    </div>
  );
};

export default WatchList;
