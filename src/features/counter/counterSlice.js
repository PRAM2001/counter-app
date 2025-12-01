import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state) {
      state.value += 1;
    },
    decrement(state) {
      state.value -= 1;
    },
    reset(state) {
      state.value = 0;
    },
    addByAmount(state, action) {
      const num = Number(action.payload) || 0;
      state.value += num;
    },
  },
});

export const { increment, decrement, reset, addByAmount } =
  counterSlice.actions;
export default counterSlice.reducer;
