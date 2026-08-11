"use client";

import "./Cart.css";

import { useDispatch, useSelector } from "react-redux";

import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

import { clearCart } from "@/redux/slices/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();

  //   const cartItems = useSelector((state) => state.cart.cartItems);
  const state = useSelector((state) => state);

  console.log("Redux State:", state);

  const cartItems = state.cart?.cartItems || [];

  // ===========================
  // EMPTY CART
  // ===========================

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="container container-240">
          <div className="cart-empty">
            <h2>Your Shopping Cart</h2>

            <p>Your cart is currently empty.</p>

            <a href="/" className="continue-shopping">
              Continue Shopping
            </a>
          </div>
        </div>
      </section>
    );
  }

  // ===========================
  // TOTAL ITEMS
  // ===========================

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <section className="cart-page">
      <div className="container container-240">
        {/* ===========================
                PAGE HEADER
            =========================== */}

        <div className="cart-header">
          <h2>Shopping Cart</h2>

          <p>
            {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        {/* ===========================
                CART CONTENT
            =========================== */}

        <div className="cart-layout">
          {/* LEFT */}

          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}

            <div className="cart-actions">
              <button
                type="button"
                className="clear-cart-btn"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* RIGHT */}

          <CartSummary />
        </div>
      </div>
    </section>
  );
}
