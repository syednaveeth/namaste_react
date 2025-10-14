import { createSlice } from "@reduxjs/toolkit";

const cartSclice = createSlice({
  name: "cart",
  initialState: {
    item: [],
  },
  reducers: {
    addItem: (state, action) => {
      state.item.push(action.payload);
    },
    removeItem: (state) => {
      state.item.pop();
    },

    clearcart: (state) => {
      state.item.length = 0;
    },
  },
});
export const { addItem, removeItem, clearcart } = cartSclice.actions;
export default cartSclice.reducer;
