import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const MovieDetails = () => {
  const location = useLocation();
  const [genres, setGenres] = useState([]);
  // Optionally fetch by id if needed
  const movie = location.state?.movie;

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/genre/movie/list?api_key=a3ae153b89393222650e9ca5fbeae782&language=en-US"
    )
      .then((res) => res.json())
      .then((genresData) => setGenres(genresData.genres));
  }, []);

  if (!movie) {
    return <div className="text-white p-4">Loading movie details...</div>;
  }

  return (
    <div className="text-white bg-black min-h-screen">
      {/* Backdrop Section */}
      {/* Backdrop Section */}
      <div className="relative w-full h-[700px] bg-zinc-900">
        <img
          src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
          alt="Backdrop"
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ objectPosition: "center top" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10 pointer-events-none" />
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 py-8 relative z-20 -mt-12 md:-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-zinc-900/90 p-6 rounded-lg shadow-xl">
          {/* Poster */}
          <div className="flex justify-center md:justify-start">
            <img
              src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
              alt="Poster"
              className="w-[180px] md:w-[250px] rounded-lg shadow object-cover"
              style={{ maxHeight: "380px", objectPosition: "top center" }}
            />
          </div>

          {/* Details */}
          <div className="col-span-2 space-y-4">
            <h1 className="text-3xl font-bold">{movie.title}</h1>
            <p className="text-gray-300 text-sm leading-relaxed">
              {movie.overview}
            </p>

            <div className="flex items-center gap-4 text-yellow-400 text-lg">
              <span>⭐ {movie.vote_average}</span>
              <span className="text-sm text-gray-400">
                ({movie.vote_count} votes)
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Released on: {movie.release_date}
            </p>
            {/* Genre tags */}
            <div className="flex flex-wrap gap-2 mt-2">
              {genres
                .filter((genre) => movie.genre_ids.includes(genre.id))
                .map((genre) => (
                  <span
                    key={genre.id}
                    className="bg-zinc-700 text-white px-3 py-1 rounded-full text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
