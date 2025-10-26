import MovieCard from "./MovieCard";

function MovieList({ movies, search, rate }) {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {movies
        .filter((movie) => {
          const title = (movie.title || "").toLowerCase();
          const q = (search || "").toLowerCase();
          const rating = movie.rating ?? 0;
          return title.includes(q) && rating >= rate;
        })
        .map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
    </div>
  );
}

export default MovieList;
