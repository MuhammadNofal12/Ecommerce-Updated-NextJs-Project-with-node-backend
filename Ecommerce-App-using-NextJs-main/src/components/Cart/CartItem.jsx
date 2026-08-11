"use client";

import Image from "next/image";
import { useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "@/redux/slices/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  // Make sure price is always a valid number
  const price = Number(item.price) || 0;
  const quantity = Number(item.quantity) || 0;
  const totalPrice = price * quantity;

  return (
    <div className="cart-item">
      {/* PRODUCT IMAGE */}

      <div className="cart-item-image">
        <Image src={item.image} alt={item.title} width={120} height={120} />
      </div>

      {/* PRODUCT DETAILS */}

      <div className="cart-item-details">
        <h3>{item.title}</h3>

        <p className="cart-category">{item.category}</p>

        <p className="cart-price">${price.toFixed(2)}</p>
      </div>

      {/* QUANTITY */}

      <div className="cart-quantity">
        <button
          type="button"
          onClick={() => dispatch(decreaseQuantity(item.id))}
        >
          -
        </button>

        <span>{quantity}</span>

        <button
          type="button"
          onClick={() => dispatch(increaseQuantity(item.id))}
        >
          +
        </button>
      </div>

      {/* TOTAL */}

      <div className="cart-total">
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      {/* REMOVE */}

      <div className="cart-remove">
        <button
          type="button"
          className="remove-btn"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
