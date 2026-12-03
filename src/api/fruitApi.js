// Data layer only: knows how to talk to the REST API, nothing about the UI.
const BASE = import.meta.env.VITE_API_BASE ?? "/api";

export async function fetchAllFruits(signal) {
  const res = await fetch(`${BASE}/fruit/all`, { signal });
  if (!res.ok) throw new Error(`The fruit service answered with ${res.status}.`);
  const json = await res.json();
  // Normalise the response so components never touch raw API shapes.
  return json.map((f) => ({
    id: f.id,
    name: f.name,
    family: f.family,
    order: f.order,
    genus: f.genus,
    nutrition: {
      calories: f.nutritions?.calories ?? 0,
      fat: f.nutritions?.fat ?? 0,
      sugar: f.nutritions?.sugar ?? 0,
      carbs: f.nutritions?.carbohydrates ?? 0,
      protein: f.nutritions?.protein ?? 0,
    },
  }));
}
