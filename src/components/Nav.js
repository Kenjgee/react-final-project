import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import logo from "../assets/fes-logo.png";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

export default function Nav({ setSearchData, setQuery, setLoading }) {
  const [searchInput, setSearchInput] = useState("");

  async function fetchMovies(searchTerm) {
    setLoading(true);

    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`,
      );

      setSearchData(response.data.Search || []);
      setQuery(searchTerm);
    } catch (error) {
      console.error(error);
      setSearchData([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(formData) {
    const searchTerm = formData.get("searchInput");
    setSearchInput(searchTerm);
    fetchMovies(searchTerm);
  }

  useEffect(() => {
    fetchMovies("Avengers");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav className="nav">
      <Link to="/" className="logo">
        <img className="logo__img" src={logo} alt="" />
        <div className="logo__title">
          <span>Simplified</span> Flix
        </div>
      </Link>

      <form className="search-form" action={handleSubmit}>
        <div className="search-form__group">
          <input
            className="search-form__input"
            type="text"
            name="searchInput"
            id="searchInput"
            placeholder="Search movies..."
            defaultValue={searchInput}
            required
          />
          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
          >
            <svg
              className="search-form__icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </form>
    </nav>
  );
}
