import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div style={{ width: "200px", border: "1px solid #ccc", padding: "10px" }}>
      <img src={movie.posterURL} alt={movie.title} style={{ width: "100%" }} />
      <h3>{movie.title}</h3>
      <p>⭐ {movie.rating}</p>
      <Link to={`/movie/${movie.id}`}>View Details</Link>
    </div>
  );
}

export default MovieCard;
