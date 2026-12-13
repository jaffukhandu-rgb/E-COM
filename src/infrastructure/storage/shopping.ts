import { emptyShop, type ShoppingState } from "@/domain/shopping";
import { catalog } from "@/infrastructure/catalog/products";

const key = "spraylite.shopping.v1";

export function readShopping(): ShoppingState {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "null");
    if (!value || typeof value !== "object") return emptyShop;
    const result: ShoppingState = { cart: {}, wishlist: [] };
    // Only catalogue IDs are accepted. Never restore prices from storage.
    for (const { id, stock } of catalog) {
      const quantity = value.cart?.[id];
      if (Number.isInteger(quantity) && quantity > 0 && stock > 0) {
        // Existing baskets are capped to the current catalogue availability.
        result.cart[id] = Math.min(quantity, stock);
      }
      if (Array.isArray(value.wishlist) && value.wishlist.includes(id)) {
        result.wishlist.push(id);
      }
    }
    return result;
  } catch {
    return emptyShop;
  }
}

export function writeShopping(state: ShoppingState) {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Blocked storage or quota failure leaves the current session usable.
  }
}
