"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { FilterId } from "@/lib/services";

export type SortOption = "featured" | "az" | "za";

type CatalogContextValue = {
  filter: FilterId;
  setFilter: (filter: FilterId) => void;
  query: string;
  setQuery: (query: string) => void;
  sort: SortOption;
  setSort: (sort: SortOption) => void;
  focusSearch: () => void;
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");

  const focusSearch = useCallback(() => {
    const input = document.getElementById("service-search");
    if (input instanceof HTMLInputElement) {
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus({ preventScroll: true });
    }
  }, []);

  const value = useMemo<CatalogContextValue>(
    () => ({ filter, setFilter, query, setQuery, sort, setSort, focusSearch }),
    [filter, query, sort, focusSearch],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error("useCatalog must be used inside a CatalogProvider");
  }
  return context;
}
