import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import MovieCard from "./MovieCard";

export default function Home() {
  const { searchData, query, loading } = useOutletContext();
  const [sortOption, setSortOption] = useState("default");

  function sortMovies(movies) {
    const sorted = [...movies];

    if (sortOption === "oldest") {
      sorted.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
    } else if (sortOption === "newest") {
      sorted.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    } else if (sortOption === "a-z") {
      sorted.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortOption === "z-a") {
      sorted.sort((a, b) => b.Title.localeCompare(a.Title));
    }

    return sorted;
  }

  const sortedMovies = sortMovies(searchData);

  return (
    <div className="main">
      <div className="controls">
        <p className="resultsInfo">
          {searchData.length > 0
            ? `Showing: ${query}`
            : query
            ? "No Movies Found"
            : "Search for a movie"}
        </p>
        <div className="sort__container">
          <label htmlFor="sortSelect">Sort:</label>
          <select
            id="sortSelect"
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
          >
            <option value="default">Default order</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="movies-grid" id="moviesGrid">
        {loading
          ? Array(10)
              .fill(0)
              .map((_, index) => <MovieCard key={index} skeleton />)
          : sortedMovies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
      </div>
    </div>
  );
}
