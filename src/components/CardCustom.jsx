import { useEffect, useState, useRef } from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { useNavigate } from "react-router-dom";
import "react-loading-skeleton/dist/skeleton.css";

const Card = ({ movie }) => {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const dragThreshold = 5;
  const startX = useRef(null);
  const hasDragged = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handlePointerDown = (e) => {
    startX.current = e.pageX || e.touches?.[0].pageX;
    hasDragged.current = false;
  };

  const handlePointerMove = (e) => {
    const x = e.pageX || e.touches?.[0].pageX;
    if (
      startX.current !== null &&
      Math.abs(x - startX.current) > dragThreshold
    ) {
      hasDragged.current = true;
    }
  };

  const handleClick = (e) => {
    if (hasDragged.current) {
      e.preventDefault(); // prevent navigation if user dragged
    } else {
      navigate(`/movie-details/${movie.id}`, { state: { movie } });
    }
  };

  return isLoading ? (
    <div className="rounded-lg overflow-hidden bg-zinc-900 shadow-md ">
      <SkeletonTheme color="#202020" highlightColor="#444">
        <Skeleton height={300} duration={2} />
      </SkeletonTheme>
    </div>
  ) : (
    <div
      className="cursor-pointer text-white select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="relative rounded-lg overflow-hidden shadow-lg group transition-transform duration-300 hover:scale-[1.05]">
        <img
          className="object-cover"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.original_title}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <h3 className="text-lg font-semibold text-white mb-1">
            {movie?.original_title}
          </h3>
          <div className="flex justify-between text-sm text-gray-300">
            <span>{movie?.release_date}</span>
            <span className="flex items-center gap-1">
              {movie?.vote_average}
              <i className="fas fa-star text-yellow-400" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
