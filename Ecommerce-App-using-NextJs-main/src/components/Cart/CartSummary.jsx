"use client";

import Link from "next/link";
import { useSelector } from "react-redux";

export default function CartSummary() {
  //   const cartItems = useSelector((state) => state.cart.cartItems);
  const state = useSelector((state) => state);

  console.log("Redux State:", state);

  const cartItems = state.cart?.cartItems || [];

  // ===========================================
  // CALCULATIONS
  // ===========================================

  const totalItems = cartItems.reduce(
    (total, item) => total + (item.quantity || 0),
    0,
  );

  const subtotal = cartItems.reduce((total, item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;

    return total + price * quantity;
  }, 0);

  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 10;

  const tax = subtotal * 0.05;

  const grandTotal = subtotal + shipping + tax;

  console.log(cartItems);
  // Free shipping over $100
  //   const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 10;

  //   // 5% Tax
  //   const tax = subtotal * 0.05;

  //   const grandTotal = subtotal + shipping + tax;

  return (
    <aside className="cart-summary">
      <h3>Order Summary</h3>

      <div className="summary-row">
        <span>Items</span>
        <span>{totalItems}</span>
      </div>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <span>Shipping</span>
        <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
      </div>

      <div className="summary-row">
        <span>Tax (5%)</span>
        <span>${tax.toFixed(2)}</span>
      </div>

      <hr />

      <div className="summary-row total">
        <span>Total</span>
        <span>${grandTotal.toFixed(2)}</span>
      </div>

      <Link href="/checkout" className="checkout-btn">
        Proceed to Checkout
      </Link>

      <Link href="/" className="continue-shopping-btn">
        Continue Shopping
      </Link>
    </aside>
  );
}
