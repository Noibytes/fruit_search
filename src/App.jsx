import { useCallback, useMemo, useState } from "react";
import useFruits from "./hooks/useFruits.js";
import SearchBar from "./components/SearchBar.jsx";
import FilterBar from "./components/FilterBar.jsx";
import FruitGrid from "./components/FruitGrid.jsx";
import FruitDetail from "./components/FruitDetail.jsx";
import { Loading, ErrorState, Empty } from "./components/StatusMessage.jsx";

const SORTERS = {
  az: (a, b) => a.name.localeCompare(b.name),
  cal: (a, b) => a.nutrition.calories - b.nutrition.calories,
  sugar: (a, b) => a.nutrition.sugar - b.nutrition.sugar,
  protein: (a, b) => b.nutrition.protein - a.nutrition.protein,
};

export default function App() {
  const { fruits, status, error, retry } = useFruits();
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState("all");
  const [sort, setSort] = useState("az");
  const [selected, setSelected] = useState(null);
  const [favs, setFavs] = useState(() => new Set());

  const toggleFav = useCallback((id) => {
    setFavs((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  // Most common families become the filter chips.
  const families = useMemo(() => {
    const counts = {};
    fruits.forEach((f) => (counts[f.family] = (counts[f.family] || 0) + 1));
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name]) => name);
  }, [fruits]);

  // Search + filter + sort all derive from state, so the grid updates as you type.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fruits
      .filter((f) => {
        if (family === "__fav" && !favs.has(f.id)) return false;
        if (family !== "all" && family !== "__fav" && f.family !== family) return false;
        if (!q) return true;
        return [f.name, f.family, f.genus, f.order].some((t) => t.toLowerCase().includes(q));
      })
      .sort(SORTERS[sort]);
  }, [fruits, query, family, sort, favs]);

  const surprise = () => {
    if (!fruits.length) return;
    setSelected(fruits[Math.floor(Math.random() * fruits.length)]);
  };

  const closeDetail = useCallback(() => setSelected(null), []);
  const clearAll = () => { setQuery(""); setFamily("all"); };

  return (
    <>
      <header className="hero">
        <div className="container">
          <h1>Fruit Finder</h1>
          <p className="lead-copy">
            Look up any fruit, see what is inside it, and learn what it does for your body.
          </p>
          <SearchBar
            value={query}
            onChange={setQuery}
            onSurprise={surprise}
            total={fruits.length}
            shown={visible.length}
          />
        </div>
      </header>

      <main className="container pb-5">
        {status === "loading" && <Loading />}
        {status === "error" && <ErrorState message={error} onRetry={retry} />}
        {status === "ready" && (
          <>
            <FilterBar
              families={families}
              family={family}
              onFamily={setFamily}
              sort={sort}
              onSort={setSort}
              favCount={favs.size}
            />
            {visible.length === 0 ? (
              <Empty query={query || (family === "__fav" ? "saved fruits" : family)} onClear={clearAll} />
            ) : (
              <FruitGrid fruits={visible} favs={favs} onToggleFav={toggleFav} onOpen={setSelected} />
            )}
          </>
        )}
      </main>

      <FruitDetail
        fruit={selected}
        isFav={selected ? favs.has(selected.id) : false}
        onToggleFav={toggleFav}
        onClose={closeDetail}
      />
    </>
  );
}
