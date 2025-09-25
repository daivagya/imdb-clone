import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import { useNavigate } from "react-router-dom";
import { useMoviesData } from "../context/MoviesDataContext";

const MySwiper = () => {
  const navigate = useNavigate();
  const { popularMovies } = useMoviesData();
  return (
    <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y]}
      spaceBetween={30}
      slidesPerView={1}
      autoplay={{ delay: 3000 }}
      loop={true}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      onSlideChange={() => console.log("slide change")}
      onSwiper={(swiper) => console.log(swiper)}
      onAutoplayResume={() => console.log("autoplay resumed")}
    >
      {popularMovies.map((movie) => {
        return movie ? (
          <SwiperSlide
            key={movie.id}
            onClick={() => navigate(`/movie-details/${movie.id}`,{ state: { movie } })}
          >
            <div className="relative">
              <div className="aspect-video max-h-[600px] overflow-hidden w-full">
                <img
                  className="w-full object-cover opacity-60 "
                  src={`https://image.tmdb.org/t/p/original/${
                    movie && movie.backdrop_path
                  }`}
                  alt={movie.title}
                />
              </div>
              <div className="absolute inset-0 p-4 sm:p-6 md:p-10 max-w-5xl mx-auto text-white flex flex-col justify-center gap-2 md:gap-4">
                <div className="text-2xl sm:text-4xl md:text-5xl font-bold">
                  {` ${movie ? movie.original_title : ""} `}
                </div>
                <div className="text-lg sm:text-2xl flex gap-x-3 sm:gap-x-5 items-center justify-center">
                  {movie ? movie.release_date : ""}{" "}
                  <span>
                    {movie ? movie.vote_average : ""}
                    <i className="fa-solid fa-star text-white/80"></i>
                  </span>
                </div>
                <div className=" hidden md:block">
                  {movie ? movie.overview : ""}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ) : (
          ""
        );
      })}
    </Swiper>
  );
};

export default MySwiper;
