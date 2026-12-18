import { useEffect, useState } from "react";

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const queryList = window.matchMedia(query);
    const onChange = () => setMatches(queryList.matches);
    queryList.addEventListener("change", onChange);
  }, [query]);

  return matches;
}
