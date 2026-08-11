import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

import storage from "redux-persist/lib/storage";

// Reducers
import cartReducer from "./slices/cartSlice";
import authReducer from "./slices/authSlice";

// ======================================
// ROOT REDUCER
// ======================================

const rootReducer = combineReducers({
  cart: cartReducer,
  auth: authReducer,
});

// ======================================
// PERSIST CONFIG
// ======================================

const persistConfig = {
  key: "root",
  storage,

  // Persist only cart
  whitelist: ["cart"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// ======================================
// STORE
// ======================================

export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// ======================================
// PERSISTOR
// ======================================

export const persistor = persistStore(store);
