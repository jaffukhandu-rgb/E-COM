import type { Product, ProductId } from "./product";

export type ShoppingState = {
  cart: Partial<Record<ProductId, number>>;
  wishlist: ProductId[];
};
export const emptyShop: ShoppingState = { cart: {}, wishlist: [] };
export type ShoppingAction =
  | { type: "restore"; state: ShoppingState }
  | { type: "add"; id: ProductId; units?: number }
  | { type: "decrease" | "remove" | "toggle" | "move"; id: ProductId };

// Stock is illustrative catalogue data, not a live inventory reservation.
export function availableToAdd(state: ShoppingState, product: Product) {
  return Math.max(0, product.stock - (state.cart[product.id] ?? 0));
}

export function shoppingReducer(
  state: ShoppingState, action: ShoppingAction, catalog: readonly Product[],
): ShoppingState {
  if (action.type === "restore") return action.state;
  const { id, type } = action;
  const product = catalog.find(item => item.id === id);
  if (!product) return state;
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
    if (quantity <= 0) return state;
    // Decrementing the final unit removes the item and restores the Add button.
    if (quantity === 1) delete cart[id];
    else cart[id] = quantity - 1;
  } else {
    if (type === "move" && !saved) return state;
    const requested = type === "add" ? action.units ?? 1 : 1;
    if (!Number.isInteger(requested) || requested < 1) return state;
    // Enforce the stock cap here as well as in every shopping control.
    const units = Math.min(requested, availableToAdd(state, product));
    if (units === 0) return state;
    cart[id] = quantity + units;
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
