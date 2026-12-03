import { useEffect, useState } from "react";

export function useBooks(key = "") {
  const [state, setState] = useState({ status: "loading", books: [], error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    setState({ status: "loading", books: [], error: "" });

    async function load() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`);
        if (!response.ok) throw new Error(`Request failed (status ${response.status}).`);
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("The data was not in the expected format.");
        if (!ignore) {
          setState({ status: data.length ? "success" : "empty", books: data, error: "" });
        }
      } catch (err) {
        if (!ignore) setState({ status: "error", books: [], error: err.message });
      }
    }
    load();
    return () => { ignore = true; };
  }, [key, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}