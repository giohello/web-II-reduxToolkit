import { createSlice } from "@reduxjs/toolkit";

export const isLoadingSlice = createSlice({
  name: "isLoading",
  initialState: {
    value: "notLoadedNotLoading",
  },
  reducers: {
    toggleLoading: (state) => {
      if (state.value === "notLoadedNotLoading") {
        state.value = "loading";
      } else if (state.value === "loading") {
        state.value = "LoadedNotLoading";
      } else if (state.value === "LoadedNotLoading") {
        state.value = "notLoadedNotLoading";
      }
    },
  },
});

export const { toggleLoading } = isLoadingSlice.actions;

export default isLoadingSlice.reducer;
