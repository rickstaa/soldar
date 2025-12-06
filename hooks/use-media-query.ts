import { useEffect, useState } from "react";

/**
 * React hook that returns whether the current viewport matches the given media query.
 * @param query - The media query string to evaluate.
 * @returns Whether the media query matches the current viewport.
 */
export function useMediaQuery(query: string) {
  const getMatch = () =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false;
  const [matches, setMatches] = useState<boolean>(getMatch);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);

    // Already initialized above. Just subscribe to changes.
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, [query]);

  return matches;
}
