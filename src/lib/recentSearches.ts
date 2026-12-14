const STORAGE_KEY = "mdfarm_recent_searches";
const MAX_ITEMS = 8;

export function getRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function save(items: string[]): string[] {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage를 못 쓰는 환경에서는 조용히 무시한다.
  }
  return items;
}

export function recordRecentSearch(query: string) {
  save([query, ...getRecentSearches().filter((q) => q !== query)].slice(0, MAX_ITEMS));
}

export function removeRecentSearch(query: string): string[] {
  return save(getRecentSearches().filter((q) => q !== query));
}

export function clearRecentSearches(): string[] {
  return save([]);
}
