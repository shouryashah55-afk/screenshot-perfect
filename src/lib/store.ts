import { useSyncExternalStore } from "react";

// Prototype persistence: everything lives in the visitor's browser (localStorage).
// Reads happen lazily inside get(), never at module scope, so SSR stays safe.
export type Store<T> = {
  get: () => T;
  set: (next: T | ((prev: T) => T)) => void;
  subscribe: (listener: () => void) => () => void;
  initial: T;
};

export function createStore<T>(key: string, initial: T): Store<T> {
  let cache: T = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  const get = (): T => {
    if (!loaded) {
      loaded = true;
      try {
        const raw = window.localStorage.getItem(key);
        cache = raw ? (JSON.parse(raw) as T) : initial;
      } catch {
        cache = initial;
      }
    }
    return cache;
  };

  return {
    initial,
    get,
    set(next) {
      cache = typeof next === "function" ? (next as (prev: T) => T)(get()) : next;
      loaded = true;
      try {
        window.localStorage.setItem(key, JSON.stringify(cache));
      } catch {
        // Storage full or blocked: keep the in-memory value for this visit.
      }
      listeners.forEach((l) => l());
    },
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => {
        if (e.key === key) {
          loaded = false;
          listener();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, () => store.initial);
}

export type Booking = {
  id: string;
  serviceName: string;
  categoryName: string;
  price: number;
  professionalName: string | null;
  name: string;
  mobile: string;
  address: string;
  pin: string;
  date: string;
  slot: string;
  problem: string;
  photoName: string | null;
  status: "Requested" | "Cancelled";
  createdAt: string;
};

export type DemoUser = { name: string; email: string; mobile: string };

export const bookingsStore = createStore<Booking[]>("fixora.bookings", []);
export const userStore = createStore<DemoUser | null>("fixora.user", null);
export const locationStore = createStore<string>("fixora.location", "Mumbai");

export function newBookingId(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return "FX-" + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

export const inr = (amount: number) => "₹" + amount.toLocaleString("en-IN");

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
