import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    // =========================================
    // ADD TO CART
    // =========================================
    addToCart: (state, action) => {
      const item = action.payload;

      const existingItem = state.cartItems.find(
        (product) => product.id === item.id,
      );

      if (existingItem) {
        existingItem.quantity += item.quantity || 1;
      } else {
        state.cartItems.push({
          ...item,
          quantity: item.quantity || 1,
        });
      }
    },

    // =========================================
    // REMOVE ITEM
    // =========================================
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload,
      );
    },

    // =========================================
    // INCREASE QUANTITY
    // =========================================
    increaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (product) => product.id === action.payload,
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // =========================================
    // DECREASE QUANTITY
    // =========================================
    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (product) => product.id === action.payload,
      );

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.cartItems = state.cartItems.filter(
          (product) => product.id !== action.payload,
        );
      }
    },

    // =========================================
    // UPDATE QUANTITY
    // =========================================
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      const item = state.cartItems.find((product) => product.id === id);

      if (item && quantity > 0) {
        item.quantity = quantity;
      }
    },

    // =========================================
    // CLEAR CART
    // =========================================
    clearCart: (state) => {
      state.cartItems = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  updateQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
