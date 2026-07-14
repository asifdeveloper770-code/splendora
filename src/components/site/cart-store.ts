import { useSyncExternalStore } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  placedAt: string;
};

type State = { items: CartItem[]; open: boolean; orders: Order[] };

const CART_KEY = "splendora:cart:v1";
const ORDERS_KEY = "splendora:orders:v1";

function loadInitial(): State {
  if (typeof window === "undefined") return { items: [], open: false, orders: [] };
  try {
    const items = JSON.parse(localStorage.getItem(CART_KEY) || "[]") as CartItem[];
    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]") as Order[];
    return { items: Array.isArray(items) ? items : [], open: false, orders: Array.isArray(orders) ? orders : [] };
  } catch {
    return { items: [], open: false, orders: [] };
  }
}

let state: State = loadInitial();
const listeners = new Set<() => void>();

const persist = () => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.items));
    localStorage.setItem(ORDERS_KEY, JSON.stringify(state.orders));
  } catch {
    // ignore quota errors
  }
};

const emit = () => {
  persist();
  listeners.forEach((l) => l());
};

export const cartActions = {
  add(item: Omit<CartItem, "qty">) {
    const existing = state.items.find((i) => i.id === item.id);
    state = {
      ...state,
      items: existing
        ? state.items.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state.items, { ...item, qty: 1 }],
      open: true,
    };
    emit();
  },
  remove(id: string) {
    state = { ...state, items: state.items.filter((i) => i.id !== id) };
    emit();
  },
  setQty(id: string, qty: number) {
    state = {
      ...state,
      items: state.items
        .map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
        .filter((i) => i.qty > 0),
    };
    emit();
  },
  open() {
    state = { ...state, open: true };
    emit();
  },
  close() {
    state = { ...state, open: false };
    emit();
  },
  checkout(): Order | null {
    if (state.items.length === 0) return null;
    const total = state.items.reduce((n, i) => n + i.price * i.qty, 0);
    const order: Order = {
      id: `SPL-${Date.now().toString(36).toUpperCase()}`,
      items: state.items,
      total,
      placedAt: new Date().toISOString(),
    };
    state = { ...state, items: [], open: false, orders: [order, ...state.orders] };
    emit();
    return order;
  },
};

export function useCart<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => selector(state),
    () => selector({ items: [], open: false, orders: [] }),
  );
}
