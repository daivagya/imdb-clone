import { useEffect } from "react";
import Hero from "../components/Hero"; 
import MovieSlider from "../components/MovieSlider";

const Home = () => {
  return (
    <main>
      <Hero />
      <MovieSlider/>
    </main>
  );
};

export default Home;
