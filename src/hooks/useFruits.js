import { useCallback, useEffect, useState } from "react";
import { fetchAllFruits } from "../api/fruitApi.js";

export default function useFruits() {
  const [fruits, setFruits] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    fetchAllFruits(controller.signal)
      .then((data) => {
        setFruits(data);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || "Could not reach the fruit service.");
        setStatus("error");
      });
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { fruits, status, error, retry };
}
