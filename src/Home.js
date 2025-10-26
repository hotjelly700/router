import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";
import { useState } from "react";

function Home({ movies, setMovies }) {
  const [search, setSearch] = useState("");
  const [rate, setRate] = useState(0);

  return (
    <div>
      <h1>🎬 My Movie App</h1>
      <Filter setSearch={setSearch} setRate={setRate} />
      <AddMovie setMovies={setMovies} />
      <MovieList movies={movies} search={search} rate={rate} />
    </div>
  );
}

export default Home;
