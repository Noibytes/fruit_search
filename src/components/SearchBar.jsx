export default function SearchBar({ value, onChange, onSurprise, total, shown }) {
  return (
    <div className="search-wrap">
      <label htmlFor="fruit-search" className="visually-hidden">
        Search fruits by name or family
      </label>
      <div className="search-box">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          id="fruit-search"
          type="search"
          className="form-control search-input"
          placeholder="Try “berry”, “citrus” or “mango”"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <button type="button" className="btn surprise-btn" onClick={onSurprise}>
          Surprise me
        </button>
      </div>
      <p className="search-count" aria-live="polite">
        Showing <strong>{shown}</strong> of {total} fruits
      </p>
    </div>
  );
}
