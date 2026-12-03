# Fruit Finder

React + Bootstrap app that fetches fruit data from the Fruityvice REST API and shows
nutrition plus eating benefits in searchable, sortable cards.

## Run it
    npm install
    npm run dev        # http://localhost:5173

The API has no CORS headers, so `vite.config.js` proxies `/api` to fruityvice.com in dev.
For production, host a small proxy (or serverless function) and set `VITE_API_BASE`
to its URL, e.g. `VITE_API_BASE=https://your-proxy.example.com/api npm run build`.

## Structure
    src/api/fruitApi.js        fetch + response normalising (no UI)
    src/hooks/useFruits.js     loading / error / retry state
    src/data/fruitInfo.js      emoji, colour, eating benefits, tips
    src/components/            SearchBar, FilterBar, FruitGrid, FruitCard,
                               FruitDetail, NutrientBar, StatusMessage
    src/App.jsx                search / filter / sort state with useState + useMemo
