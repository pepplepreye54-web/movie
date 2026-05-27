export default function Filter({ setTitleFilter, setRatingFilter, ratingFilter }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search by title..."
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <div className="rating-filter">
        <label>Minimum Rating: {ratingFilter} ⭐</label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={ratingFilter}
          onChange={(e) => setRatingFilter(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
}