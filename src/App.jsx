import { useEffect, useState } from "react";
import Search from "./components/Search.jsx";
import Spinner from "./components/Spinner.jsx";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMBD_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  
const fetchMovies = async () => {
  setisLoading(true);
  setErrorMessage("");
  try {
    const endpoint = `${API_BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`;

    const response = await fetch(endpoint, API_OPTIONS);

    if (!response.ok) {
      throw new Error(`Failed to fetch movies`);
    }

    const data = await response.json();

    // console.log(data);
    //  check data is fetch or not in using console


      // setMovieList(data.result || 'failed to fetch movies');
      setMovieList(data.results   || []);

    setMovieList(data.results || 'failed to fetch movies');
  } catch (error) {
    console.error("Error fetching movies:", error);
    setErrorMessage("Error fetching movies. Please try again later.");
  } finally {
    setisLoading(false);
  }
};


  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hastle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        <section className="all-movies">
          <h2 className="mt-[40px]">All Movies</h2>

          {isLoading ? (
            <Spinner/>
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
  <p key={movie.id} className="text-white">
    {movie.title}
  </p>
))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default App;
