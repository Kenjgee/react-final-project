export default function Home() {
  return (
    <div className="main">
      <div className="controls">
        <p className="resultsInfo">Search for a movie</p>
        <div className="sort__container">
          <label htmlFor="sortSelect">Sort:</label>
          <select id="sortSelect" disabled>
            <option>A - Z</option>
          </select>
        </div>
      </div>

      <div className="movies-grid" id="moviesGrid"></div>
    </div>
  );
}