import { useState } from "react";
import "./App.css";
import Header from "./TodoComponents/Header";
import { Route, Routes } from "react-router-dom";
import AddTodo from "./TodoPages/Todo";
import TodoList from "./TodoPages/TodoList";
import Home from "./TodoPages/Home";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddTodo />} />
        <Route path="/edit/:id" element={<AddTodo />} />
        <Route path="/list" element={<TodoList />} />
         <Route path="/todos" element={<TodoList />} />
        
      </Routes>
    </>
  );
}

export default App;
