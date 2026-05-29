import React from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { addTodo, updateTodo } from "../ReduxJs/Todoslice";

const AddTodo = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const todos = useSelector((state) => state.todo.items);
  const existingTodo = todos.find((item) => item.id === id);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: existingTodo ? { task: existingTodo.task } : { task: "" },

    onSubmit: (values, { resetForm }) => {
      if (isEditMode) {
        dispatch(
          updateTodo({
            id,
            task: values.task,
            completed: existingTodo?.completed ?? false,
          }),
        );
      } else {
        dispatch(
          addTodo({
            id: crypto.randomUUID(),
            task: values.task,
            completed: false,
          }),
        );
      }
      resetForm();

      setTimeout(() => {
        navigate("/todos");
      }, 2000);
    },
  });

  return (
    <div className="d-flex justify-content-center align-items-center mt-5 ml-5">
      <div className="card shadow-lg border-0 w-1/3">
        <div className="card-body p-4">
          <h4 className="text-center mb-5">
            {isEditMode ? "Update Todo" : "Add Todo"}
          </h4>

          <form onSubmit={formik.handleSubmit}>
            <input
              type="text"
              name="task"
              value={formik.values.task}
              onChange={formik.handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
              placeholder="Enter your task..."
            />

            <button
              type="submit"
              className="btn bg-black text-white w-full mt-6 p-1 cursor-pointer"
            >
              {isEditMode ? "Update" : "Add"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTodo;
