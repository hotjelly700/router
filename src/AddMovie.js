import { useState } from "react";

function AddMovie({ setMovies }) {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
    trailerLink: "",
  });

  const handleAdd = () => {
    setMovies((prev) => [
      ...prev,
      { ...newMovie, id: Date.now() },
    ]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0, trailerLink: "" });
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Title"
        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Description"
        onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
      />
      <input
        type="text"
        placeholder="Poster URL"
        onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
      />
      <input
        type="number"
        placeholder="Rating"
        onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })}
      />
      <input
        type="text"
        placeholder="Trailer Link (embed URL)"
        onChange={(e) => setNewMovie({ ...newMovie, trailerLink: e.target.value })}
      />
      <button onClick={handleAdd}>Add Movie</button>
    </div>
  );
}

export default AddMovie;
