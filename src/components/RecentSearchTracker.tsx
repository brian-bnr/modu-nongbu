"use client";

import { useEffect } from "react";
import { recordRecentSearch } from "@/lib/recentSearches";

/** 검색 결과 화면이 열릴 때 검색어를 이 기기에 기억해 둔다. */
export function RecentSearchTracker({ query }: { query: string }) {
  useEffect(() => {
    recordRecentSearch(query);
  }, [query]);
  return null;
}
