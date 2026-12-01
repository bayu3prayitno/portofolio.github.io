import { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

const API_BASE = "https://triprayitno.freehosting.dev/api";

// Returns the API payload, or null while loading or when the API is unreachable.
// Callers fall back to the local data in src/data/db.json.
export function usePortfolioApi(resource) {
  const { language } = useLanguage();
  const [data, setData] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE}/${language}/${resource}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((json) => setData(json?.data ?? null))
      .catch(() => {
        if (!controller.signal.aborted) setData(null);
      });

    return () => controller.abort();
  }, [language, resource]);

  return data;
}
