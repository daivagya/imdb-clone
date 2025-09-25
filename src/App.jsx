import React from "react";
import "./App.css";
import { Routes, Route, useMatch } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/header";
import MoviesDataProvider from "./context/MoviesDataContext";
import MoviesList from "./pages/MoviesList";
import WatchList from "./pages/WatchList";
import MovieDetails from "./pages/MovieDetails";
const App = () => {
  return (
    <>
      <MoviesDataProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie-details/:id" element={<MovieDetails />} />
          <Route path="/movies/:type" element={<MoviesList />} />
          <Route path="/watchlist" element={<WatchList />} />
          <Route path="*" element={<h1>404:page not found</h1>} />
        </Routes>
      </MoviesDataProvider>
    </>
  );
};

export default App;
