import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const poster = movie.Poster === "N/A" ? "" : movie.Poster;

  return (
    <Link to={`/${movie.imdbID}`} className="movie-card">
      {poster ? (
        <img className="movie-card__img" src={poster} alt={movie.Title} />
      ) : (
        <div className="movie-card__poster-placeholder">
          Movie Poster
          <br />
          Not Available
        </div>
      )}
      <h3 className="movie-card__title">{movie.Title}</h3>
      <p className="movie-card__year">{movie.Year}</p>
    </Link>
  );
}
