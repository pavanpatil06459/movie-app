const Footer = () => {
  return (
    <footer className="mt-20 border-t border-light-100/10 pt-8 text-center">
      <h3 className="text-2xl font-bold text-gradient">MovieMint</h3>

      <p className="mt-2 text-sm text-light-200">
        Search movies and discover what's trending.
      </p>

      <div className="mt-4 flex justify-center gap-6 text-sm font-medium">
        <a
          href="https://github.com/pavanpatil06459"
          target="_blank"
          rel="noreferrer"
          className="text-light-100 hover:text-white"
        >
          GitHub
        </a>
        <a
          href="https://www.themoviedb.org"
          target="_blank"
          rel="noreferrer"
          className="text-light-100 hover:text-white"
        >
          TMDB
        </a>
      </div>

      <p className="mt-6 text-xs text-gray-100">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>

      <p className="mt-2 text-xs text-gray-100">
        © {new Date().getFullYear()} Pavan Patil. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;