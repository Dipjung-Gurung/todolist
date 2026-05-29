import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { completeTodo, deleteTodo } from "../ReduxJs/Todoslice";

const TodoList = () => {
  const todos = useSelector((state) => state.todo.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  return (
    <div className="flex flex-col items-center mt-10 gap-10">

      <div className="w-full max-w-xl">
        <h4 className="text-center text-2xl font-bold mb-6">Active Tasks</h4>
        {activeTodos.map((todo) => (
          <div
            key={todo.id}
            className="flex justify-between items-center p-4 mb-3 rounded-xl shadow-md border bg-white border-blue-400"
          >
            <span className="text-lg font-medium text-gray-800">
              {todo.task}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => dispatch(completeTodo(todo.id))}
                className="px-3 py-1 text-sm rounded-md border border-green-500 text-green-600 hover:bg-green-500 hover:text-white transition duration-150 delay-100 cursor-pointer"
              >
                Complete
              </button>

              <button
                onClick={() => navigate(`/edit/${todo.id}`)}
                className="px-3 py-1 text-sm rounded-md border border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white transition duration-150 delay-100 cursor-pointer"
              >
                Update
              </button>

              <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                className="px-3 py-1 text-sm rounded-md border border-red-500 text-red-600 hover:bg-red-500 hover:text-white transition duration-150 delay-100 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full max-w-xl bg-gray-100 p-10 mx-4 rounded-2xl">
        <h4 className="text-center text-2xl font-bold mb-6 text-green-900">
          Completed Tasks
        </h4>
        {completedTodos.map((todo) => (
          <div
            key={todo.id}
            className="flex justify-between items-center p-4 mb-3 rounded-xl shadow-md border bg-green-50 border-green-400"
          >
            <span className="text-lg font-medium line-through text-gray-400">
              {todo.task}
            </span>

            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm rounded-md bg-green-500 text-white opacity-70 cursor-not-allowed">
                Done
              </button>

              <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                className="px-3 py-1 text-sm rounded-md border border-red-500 text-red-600 hover:bg-red-500 hover:text-white transition duration-150 delay-100 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default TodoList;
