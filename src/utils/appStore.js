import { configureStore } from "@reduxjs/toolkit";
import cartSclice from "./cartSlice";

const appStore = configureStore({
  reducer: {
    cart: cartSclice,
  },
});

export default appStore;
