"use client";

import Image from "next/image";
import {
  createContext, useContext, useEffect, useReducer, useRef, useState,
  type Dispatch, type ReactNode,
} from "react";
import type { ProductId } from "@/domain/product";
import {
  emptyShop, availableToAdd, selectBasket, selectSaved, shoppingReducer,
  type ShoppingState, type ShoppingAction,
} from "@/domain/shopping";
import { catalog } from "@/infrastructure/catalog/products";
import { readShopping, writeShopping } from "@/infrastructure/storage/shopping";

type Drawer = "cart" | "wishlist";
const Shop = createContext<{
  state: ShoppingState;
  dispatch: Dispatch<ShoppingAction>;
  open: (kind: Drawer) => void;
  add: (id: ProductId, units?: number, move?: boolean) => void;
} | null>(null);

function useShop() {
  const shop = useContext(Shop);
  if (!shop) throw new Error("Shopping controls require ShoppingProvider");
  return shop;
}

function nameOf(id: ProductId) {
  return catalog.find(p => p.id === id)!.name;
}

function reduce(state: ShoppingState | null, action: ShoppingAction) {
  return shoppingReducer(state ?? emptyShop, action, catalog);
}

export function ShoppingProvider({ children }: { children: ReactNode }) {
  // null keeps the server and first client render identical and prevents an
  // initial empty write from replacing the stored basket.
  const [restored, dispatch] = useReducer(reduce, null);
  const state = restored ?? emptyShop;
  const [drawer, setDrawer] = useState<Drawer | null>(null);
  const [notice, setNotice] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    dispatch({ type: "restore", state: readShopping() });
    return () => window.clearTimeout(timer.current);
  }, []);
  useEffect(() => {
    if (restored) writeShopping(restored);
  }, [restored]);

  function open(kind: Drawer | null) {
    window.clearTimeout(timer.current);
    setNotice("");
    setDrawer(kind);
  }

  function add(id: ProductId, units = 1, move = false) {
    const product = catalog.find(item => item.id === id);
    if (!product || !Number.isInteger(units) || units < 1) return;
    if (move && !state.wishlist.includes(id)) return;
    const quantity = state.cart[id] ?? 0;
    const accepted = Math.min(move ? 1 : units, availableToAdd(state, product));
    if (!accepted) return;
    dispatch(move ? { type: "move", id } : { type: "add", id, units: accepted });
    setNotice(nameOf(id) + " added to cart · " + (quantity + accepted) + " in cart");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNotice(""), 2400);
  }

  return (
    <Shop.Provider value={{ state, dispatch, open, add }}>
      {children}
      <div className="shop-toast" role="status">{!drawer && notice}</div>
      {drawer && <ShoppingDrawer kind={drawer} notice={notice} dismiss={() => open(null)} />}
    </Shop.Provider>
  );
}

function Icon({ type }: { type: Drawer }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === "wishlist"
        ? <path d="M12 21 3.7 12.5C-1.5 6.8 6.4-.5 12 5.8 17.6-.5 25.5 6.8 20.3 12.5Z" />
        : <path d="M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3" />}
    </svg>
  );
}

export function ShoppingButtons() {
  const { state, open } = useShop();
  const counts = { wishlist: state.wishlist.length, cart: selectBasket(state, catalog).count };
  return (
    <div className="shop-buttons">
      {(["wishlist", "cart"] as const).map(kind => (
        <button key={kind} type="button" aria-haspopup="dialog"
          aria-label={`Open ${kind} (${counts[kind]})`} onClick={() => open(kind)}>
          <Icon type={kind} /><span>{counts[kind]}</span>
        </button>
      ))}
    </div>
  );
}

export function SaveButton({ id }: { id: ProductId }) {
  const { state, dispatch } = useShop();
  return (
    <button type="button" className="save-button" aria-label={`Save ${nameOf(id)} to wishlist`}
      aria-pressed={state.wishlist.includes(id)} onClick={() => dispatch({ type: "toggle", id })}>
      <Icon type="wishlist" />
    </button>
  );
}

export function AddButton({ id }: { id: ProductId }) {
  const { state, add } = useShop();
  const product = catalog.find(item => item.id === id)!;
  const [requested, setRequested] = useState(1);
  const quantity = state.cart[id] ?? 0;
  const remaining = availableToAdd(state, product);
  // Clamp the selection if another control changes the cart.
  const selected = Math.min(requested, remaining);
  return (
    <div className="product-purchase">
      <div className="product-availability" aria-live="polite">
        <span className={remaining === 0 ? "stock-full" : quantity > 0 ? "stock-low" : "stock-in"}>
          <span className="stock-dot" aria-hidden="true" />
          {remaining === 0 ? "Limit reached" : quantity > 0 ? `${remaining} left` : "In stock"}
        </span>
        <span className="product-cart-count">{quantity} in cart</span>
      </div>
      <div className="purchase-split">
        <div className="purchase-quantity" role="group" aria-label={`Select ${product.name} quantity`}>
          <button type="button" disabled={selected <= 1}
            aria-label={`Select fewer ${product.name} units`}
            onClick={() => setRequested(Math.max(1, selected - 1))}>−</button>
          <output aria-label={`Selected ${product.name} quantity`}>{selected}</output>
          <button type="button" disabled={selected >= remaining}
            aria-label={`Select more ${product.name} units`}
            onClick={() => setRequested(selected + 1)}>+</button>
        </div>
        <button type="button" className="purchase-add" disabled={!remaining}
          aria-label={remaining ? `Add ${selected} ${product.name} to cart` : `${product.name} cart limit reached`}
          onClick={() => { add(id, selected); setRequested(1); }}>
          <Icon type="cart" /><span>{remaining ? "Add" : "Full"}</span>
        </button>
      </div>
    </div>
  );
}

function ShoppingDrawer({ kind, notice, dismiss }: {
  kind: Drawer; notice: string; dismiss: () => void;
}) {
  const { state, dispatch, add } = useShop();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const cart = kind === "cart";
  const basket = selectBasket(state, catalog);
  const items = cart ? basket.items : selectSaved(state, catalog);
  const title = cart ? "Your cart" : "Your wishlist";

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  function remove(id: ProductId, move = false) {
    if (move) add(id, 1, true);
    else dispatch({ type: cart ? "remove" : "toggle", id });
    closeButton.current?.focus({ preventScroll: true });
  }

  return (
    <dialog ref={dialog} className="shopping-drawer" aria-labelledby="drawer-title"
      onClose={event => { if (!event.currentTarget.open) dismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="drawer-shell">
        <header>
          <h2 id="drawer-title">{title} <span>({cart ? basket.count : items.length})</span></h2>
          <button type="button" ref={closeButton} aria-label="Close drawer"
            onClick={() => dialog.current?.close()}>×</button>
        </header>
        <div className="drawer-list">
          {!items.length && <div className="drawer-empty">
            <Icon type={kind} />
            <h3>{title} is empty</h3>
            <p>{cart ? "Explore the collection to add a spray." : "Tap a heart to save your favourites."}</p>
          </div>}
          {items.map(product => {
            const { id, name, image, tint, demoPriceInr } = product;
            const quantity = state.cart[id] ?? 0;
            return (
              <article className="drawer-item" key={id}>
                <div style={{ background: tint }}><Image src={image} width={40} height={145} alt="" unoptimized /></div>
                <div>
                  <h3>{name}</h3>
                  <p>Demo price · ₹{demoPriceInr}{cart && " each"}</p>
                  {cart ? <div className="quantity">
                    <button type="button" disabled={quantity <= 1} aria-label={`Decrease ${name} quantity`}
                      onClick={() => dispatch({ type: "decrease", id })}>−</button>
                    <output aria-label={`${name} quantity`}>{quantity}</output>
                    <button type="button" disabled={quantity >= product.stock} aria-label={`Increase ${name} quantity`}
                      onClick={() => dispatch({ type: "add", id })}>+</button>
                  </div> : <button className="move-button" type="button" disabled={quantity >= product.stock}
                    onClick={() => remove(id, true)}>
                    {quantity >= product.stock ? "Cart limit reached" : "Move to cart"}
                    <span className="sr-only"> · {name}</span>
                  </button>}
                  <button className="remove-button" type="button" onClick={() => remove(id)}>
                    Remove<span className="sr-only"> {name}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        <footer>
          {cart && <p aria-live="polite">Demo subtotal <strong>₹{basket.subtotal.toLocaleString("en-IN")}</strong></p>}
          {!cart && <div role="status">{notice}</div>}
          <a href="#shop" onClick={() => dialog.current?.close()}>Continue shopping <span aria-hidden="true">↗</span></a>
        </footer>
      </div>
    </dialog>
  );
}
