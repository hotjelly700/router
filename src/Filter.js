function Filter({ setSearch, setRate }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by title..."
        onChange={(e) => setSearch(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min rating"
        min="0"
        max="5"
        onChange={(e) => setRate(Number(e.target.value))}
      />
    </div>
  );
}

export default Filter;
