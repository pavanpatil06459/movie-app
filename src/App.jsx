import { useEffect, useState } from "react";
import Search from "./components/Search.jsx";
import Spinner from "./components/Spinner.jsx";
import MovieCart from "./components/MovieCart.jsx";
import { useDebounce } from "react-use";
import { getTrendingMovies, updateSearchCount } from "./components/appwrite.js";
import Footer from "./components/Footer.jsx";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [trendingMovies, setTrendingMovies] = useState([]);

  // Fetch movies from TMDB API
  const fetchMovies = async (query = "") => {
    setErrorMessage("");

    try {
      const endpoint = query.trim()
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query.trim())}`
        : `${API_BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();

      const movies = data.results || [];

      setMovieList(movies);

      // Update search count in Appwrite
      if (query.trim() && movies.length > 0) {
        try {
          await updateSearchCount(query.trim(), movies[0]);
        } catch (error) {
          console.error("Appwrite search tracking error:", error);
        }
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
      setErrorMessage("Error fetching movies. Please try again later.");
      setMovieList([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Debounce search to avoid unnecessary API calls
  useDebounce(
    () => {
      setIsLoading(true);
      fetchMovies(searchTerm);
    },
    500,
    [searchTerm],
  );

  useEffect(() => {
    let isActive = true;

    const loadTrendingMovies = async () => {
      const movies = await getTrendingMovies();
      if (isActive) {
        setTrendingMovies(movies);
      }
    };

    loadTrendingMovies();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />

          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="all-movies">
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCart key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
        <div className="wrapper">
          <Footer />
        </div>
      </div>
    </main>
  );
};

export default App;
