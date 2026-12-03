"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { catalogProducts, type CatalogProduct } from "../data/polymers";

type QuoteContextValue = {
  selectedIds: string[];
  selectedProducts: CatalogProduct[];
  isSelected: (id: string) => boolean;
  toggleItem: (id: string) => void;
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  setItems: (ids: string[]) => void;
};

const STORAGE_KEY = "indras_polymers_quote_ids";
const QUOTE_EVENT = "indras-quote-change";
const EMPTY_IDS: string[] = [];

const QuoteContext = createContext<QuoteContextValue | null>(null);
const validIds = new Set(catalogProducts.map((p) => p.id));

let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_IDS;

export function normalizeSelectionToId(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (validIds.has(trimmed)) return trimmed;

  const lower = trimmed.toLowerCase();
  const match = catalogProducts.find(
    (p) =>
      p.id.toLowerCase() === lower ||
      p.quoteLabel.toLowerCase() === lower ||
      p.slug === lower ||
      (p.gradeCode && p.gradeCode.toLowerCase() === lower) ||
      p.name.toLowerCase() === lower
  );
  return match ? match.id : null;
}

function readStoredIds(): string[] {
  if (typeof window === "undefined") return EMPTY_IDS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_IDS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedParsed = EMPTY_IDS;
      return cachedParsed;
    }
    const normalized = parsed
      .map((item) =>
        typeof item === "string" ? normalizeSelectionToId(item) : null
      )
      .filter((item): item is string => Boolean(item));
    cachedParsed = Array.from(new Set(normalized));
    return cachedParsed;
  } catch {
    return EMPTY_IDS;
  }
}

function writeStoredIds(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    const unique = Array.from(new Set(ids));
    const serialized = JSON.stringify(unique);
    cachedRaw = serialized;
    cachedParsed = unique;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(QUOTE_EVENT));
  } catch {
    // Ignore storage errors
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(QUOTE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(QUOTE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const selectedIds = useSyncExternalStore(
    subscribe,
    readStoredIds,
    () => EMPTY_IDS
  );

  const isSelected = useCallback(
    (id: string) => selectedIds.includes(id),
    [selectedIds]
  );

  const toggleItem = useCallback((id: string) => {
    const current = readStoredIds();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeStoredIds(next);
  }, []);

  const addItem = useCallback((id: string) => {
    const current = readStoredIds();
    if (!current.includes(id)) {
      writeStoredIds([...current, id]);
    }
  }, []);

  const removeItem = useCallback((id: string) => {
    const current = readStoredIds();
    writeStoredIds(current.filter((item) => item !== id));
  }, []);

  const clearItems = useCallback(() => {
    writeStoredIds([]);
  }, []);

  const setItems = useCallback((ids: string[]) => {
    writeStoredIds(ids);
  }, []);

  const selectedProducts = useMemo(
    () => catalogProducts.filter((p) => selectedIds.includes(p.id)),
    [selectedIds]
  );

  const value = useMemo(
    () => ({
      selectedIds,
      selectedProducts,
      isSelected,
      toggleItem,
      addItem,
      removeItem,
      clearItems,
      setItems,
    }),
    [
      selectedIds,
      selectedProducts,
      isSelected,
      toggleItem,
      addItem,
      removeItem,
      clearItems,
      setItems,
    ]
  );

  return (
    <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote must be used inside QuoteProvider");
  }
  return ctx;
}
