import { configureStore } from "@reduxjs/toolkit";
import dataReducer from "./slice/dataSlice";
import isLoadingReducer from "./slice/isLoadingSlice";

export default configureStore({
  reducer: {
    data: dataReducer,
    isLoading: isLoadingReducer,
  },
});
