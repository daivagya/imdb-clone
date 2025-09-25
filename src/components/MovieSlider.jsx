import { useRef, useEffect, useState } from "react";
import Card from "./CardCustom";
import {
  useMoviesData
} from "../context/MoviesDataContext";

const useScrollScaling = (ref, list) => {
  const [scales, setScales] = useState([]);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const handleScroll = () => {
      const { left, width } = container.getBoundingClientRect();
      const center = left + width / 2;

      const newScales = Array.from(container.children).map((child) => {
        const childBox = child.getBoundingClientRect();
        const childCenter = childBox.left + childBox.width / 2;
        const distance = Math.abs(center - childCenter);
        const maxDistance = width / 2;

        const scale = 1.1 - (distance / maxDistance) * 0.2;
        return Math.max(0.9, Math.min(1.1, scale));
      });

      setScales(newScales);
    };

    container.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => container.removeEventListener("scroll", handleScroll);
  }, [ref, list]);

  return scales;
};

const useDragToScroll = (ref) => {
  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    const start = (e) => {
      isDown = true;
      container.classList.add("scrolling");
      startX = e.pageX || e.touches?.[0].pageX;
      scrollLeft = container.scrollLeft;
    };

    const move = (e) => {
      if (!isDown) return;
      const x = e.pageX || e.touches?.[0].pageX;
      const walk = (x - startX) * -1;
      container.scrollLeft = scrollLeft + walk;
    };

    const end = () => {
      isDown = false;
      container.classList.remove("scrolling");
    };

    container.addEventListener("mousedown", start);
    container.addEventListener("mousemove", move);
    container.addEventListener("mouseup", end);
    container.addEventListener("mouseleave", end);

    container.addEventListener("touchstart", start);
    container.addEventListener("touchmove", move);
    container.addEventListener("touchend", end);

    return () => {
      container.removeEventListener("mousedown", start);
      container.removeEventListener("mousemove", move);
      container.removeEventListener("mouseup", end);
      container.removeEventListener("mouseleave", end);
      container.removeEventListener("touchstart", start);
      container.removeEventListener("touchmove", move);
      container.removeEventListener("touchend", end);
    };
  }, [ref]);
};

const MovieSection = ({ title, movies }) => {
  const containerRef = useRef(null);
  const scales = useScrollScaling(containerRef, movies);
  useDragToScroll(containerRef);

  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl lg:text-4xl text-white font-semibold mb-4">{title}</h2>
      <div
        ref={containerRef}
        className="py-10 items-stretch flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory touch-pan-x cursor-grab active:cursor-grabbing scrollbar-thin user-select-none"
        style={{
          WebkitOverflowScrolling: "touch",
          scrollbarColor: "#888 transparent",
        }}
      >
        {movies.slice(0, 10).map((movie, index) => (
          <div
            key={movie.id}
            className="transition-transform duration-300 snap-center flex-shrink-0 origin-center w-[160px] sm:w-[180px] md:w-[200px] lg:w-[220px] xl:w-[240px]"
            style={{ transform: `scale(${scales[index] || 1})` }}
          >
            <Card movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default function MovieSlider() {
  const { topRatedMovies } = useMoviesData();
  const { upcomingMovies } = useMoviesData();

  return (
    <div className="px-4 py-6">
      <MovieSection title="Top Rated Movies" movies={topRatedMovies} />
      <MovieSection title="Upcoming Movies" movies={upcomingMovies} />
    </div>
  );
}
