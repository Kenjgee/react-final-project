import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

export default function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchMovieDetails() {
    setLoading(true);

    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`
      );

      if (response.data.Response === "False") {
        setMovie(null);
      } else {
        setMovie(response.data);
      }
    } catch (error) {
      console.error(error);
      setMovie(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMovieDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imdbID]);

  if (loading) {
    return (
      <div className="main">
        <div className="movie-details__container">
          <div className="movie-details__content">
            <div className="movie-details__poster--wrapper">
              <div className="movie-details__poster--skeleton"></div>
              <div className="movie-details__info--skeleton">
                <div className="movie-details__title--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
              </div>
            </div>

            <div className="movie-details__text--wrapper">
              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div>
              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div>
              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div>
              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="main">
        <div className="movie-details__container">
          <p>Movie not found.</p>
          <Link to="/" className="movie-details__back-link">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const poster = movie.Poster === "N/A" ? "" : movie.Poster;

  return (
    <div className="main">
      <div className="movie-details__container">
        <div className="movie-details__back">
          <Link to="/" className="movie-details__back-link">
            ← Back
          </Link>
        </div>

        <div className="movie-details__content">
          <div className="movie-details__poster--wrapper">
            {poster ? (
              <img
                className="movie-details__poster"
                src={poster}
                alt={movie.Title}
              />
            ) : (
              <div className="movie-details__poster-placeholder">
                Movie Poster
                <br />
                Not Available
              </div>
            )}

            <div className="movie-details__info">
              <h2 className="movie-details__title">{movie.Title}</h2>
              <p className="movie-details__year">
                <strong>Year:</strong> {movie.Year}
              </p>
              <p className="movie-details__rating">
                <strong>Rating:</strong>{" "}
                {movie.imdbRating === "N/A" ? "N/A" : `${movie.imdbRating}/10`}
              </p>
              <p className="movie-details__released">
                <strong>Released:</strong> {movie.Released}
              </p>
            </div>
          </div>

          <div className="movie-details__text--wrapper">
            <div className="movie-details__detail">
              <h3>Genre</h3>
              <p>{movie.Genre === "N/A" ? "N/A" : movie.Genre}</p>
            </div>
            <div className="movie-details__detail">
              <h3>Writer</h3>
              <p>{movie.Writer === "N/A" ? "N/A" : movie.Writer}</p>
            </div>
            <div className="movie-details__detail">
              <h3>Actors</h3>
              <p>{movie.Actors === "N/A" ? "N/A" : movie.Actors}</p>
            </div>
            <div className="movie-details__detail">
              <h3>Plot</h3>
              <p>{movie.Plot === "N/A" ? "N/A" : movie.Plot}</p>
            </div>
            <div className="movie-details__detail">
              <h3>Language</h3>
              <p>{movie.Language === "N/A" ? "N/A" : movie.Language}</p>
            </div>
            <div className="movie-details__detail">
              <h3>Awards</h3>
              <p>{movie.Awards === "N/A" ? "N/A" : movie.Awards}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
