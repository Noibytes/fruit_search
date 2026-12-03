const SORTS = [
  { id: "az", label: "A to Z" },
  { id: "cal", label: "Fewest calories" },
  { id: "sugar", label: "Least sugar" },
  { id: "protein", label: "Most protein" },
];

export default function FilterBar({ families, family, onFamily, sort, onSort, favCount }) {
  return (
    <div className="filter-bar">
      <div className="chips" role="group" aria-label="Filter by plant family">
        <button
          type="button"
          className={`chip ${family === "all" ? "on" : ""}`}
          aria-pressed={family === "all"}
          onClick={() => onFamily("all")}
        >
          All
        </button>
        <button
          type="button"
          className={`chip ${family === "__fav" ? "on" : ""}`}
          aria-pressed={family === "__fav"}
          onClick={() => onFamily("__fav")}
        >
          ♥ Saved ({favCount})
        </button>
        {families.map((f) => (
          <button
            key={f}
            type="button"
            className={`chip ${family === f ? "on" : ""}`}
            aria-pressed={family === f}
            onClick={() => onFamily(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="sort">
        <label htmlFor="sort-by">Sort by</label>
        <select id="sort-by" className="form-select" value={sort} onChange={(e) => onSort(e.target.value)}>
          {SORTS.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
