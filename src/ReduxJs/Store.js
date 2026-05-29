import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../ReduxJs/Todoslice";

export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
});
