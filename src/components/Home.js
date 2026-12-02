import { useOutletContext } from "react-router-dom";
import MovieCard from "./MovieCard";

export default function Home() {
  const { searchData, query } = useOutletContext();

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
          <select id="sortSelect" disabled>
            <option>A - Z</option>
          </select>
        </div>
      </div>

      <div className="movies-grid" id="moviesGrid">
        {searchData.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
