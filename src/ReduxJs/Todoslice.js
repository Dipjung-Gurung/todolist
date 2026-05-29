import { createSlice } from "@reduxjs/toolkit";
import { getData, setData } from "../local/local";

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    items: getData(),
  },

  reducers: {
    addTodo: (state, action) => {
      console.log(action.payload);
      state.items.push(action.payload);
      setData(state.items);
    },

    updateTodo: (state, action) => {
      console.log(action.payload);
      state.items = state.items.map((item) =>
        item.id === action.payload.id ? { ...item, ...action.payload } : item,
      );
      setData(state.items);
    },

    deleteTodo: (state, action) => {
      console.log(action.payload);
      state.items = state.items.filter((item) => item.id !== action.payload);
      setData(state.items);
    },

    completeTodo: (state, action) => {
      console.log(action.payload);
      state.items = state.items.map((item) =>
        item.id === action.payload ? { ...item, completed: true } : item,
      );
      setData(state.items);
    },
  },
});

export const { addTodo, updateTodo, deleteTodo, completeTodo } = todoSlice.actions;

export default todoSlice.reducer;
