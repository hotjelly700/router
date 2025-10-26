import { useParams, Link } from "react-router-dom";

function MovieDescription({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  return (
    <div>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <iframe
        width="560"
        height="315"
        src={movie.trailerLink}
        title={movie.title}
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <br />
      <Link to="/">⬅️ Back to Home</Link>
    </div>
  );
}

export default MovieDescription;
