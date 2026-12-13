import type { Product, ProductId } from "./product";

export const MAX_QUANTITY = 99;
export type ShoppingState = {
  cart: Partial<Record<ProductId, number>>;
  wishlist: ProductId[];
};
export const emptyShop: ShoppingState = { cart: {}, wishlist: [] };
export type ShoppingAction =
  | { type: "restore"; state: ShoppingState }
  | { type: "add" | "decrease" | "remove" | "toggle" | "move"; id: ProductId };

export function shoppingReducer(state: ShoppingState, action: ShoppingAction): ShoppingState {
  if (action.type === "restore") return action.state;
  const { id, type } = action;
  const saved = state.wishlist.includes(id);
  const without = state.wishlist.filter(item => item !== id);
  if (type === "toggle") {
    return { ...state, wishlist: saved ? without : [...state.wishlist, id] };
  }

  const cart = { ...state.cart };
  const quantity = cart[id] ?? 0;
  if (type === "remove") {
    delete cart[id];
  } else if (type === "decrease") {
    if (quantity <= 1) return state;
    cart[id] = quantity - 1;
  } else {
    if (quantity >= MAX_QUANTITY || (type === "move" && !saved)) return state;
    cart[id] = quantity + 1;
  }
  return { cart, wishlist: type === "move" ? without : state.wishlist };
}

export function selectBasket(state: ShoppingState, catalog: readonly Product[]) {
  const items = catalog.filter(p => state.cart[p.id]);
  let count = 0;
  let subtotal = 0;
  for (const item of items) {
    const quantity = state.cart[item.id] ?? 0;
    count += quantity;
    subtotal += quantity * item.demoPriceInr;
  }
  return { items, count, subtotal };
}

export function selectSaved(state: ShoppingState, catalog: readonly Product[]) {
  return catalog.filter(p => state.wishlist.includes(p.id));
}
