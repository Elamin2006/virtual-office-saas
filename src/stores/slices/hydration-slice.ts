import { createSlice } from "@reduxjs/toolkit";

interface HydrationState {
  isHydrated: boolean;
}

const initialState: HydrationState = {
  isHydrated: false,
};

const hydrationSlice = createSlice({
  name: "hydration",
  initialState,
  reducers: {
    markHydrated(state) {
      state.isHydrated = true;
    },
  },
});

export const { markHydrated } = hydrationSlice.actions;

export default hydrationSlice.reducer;
