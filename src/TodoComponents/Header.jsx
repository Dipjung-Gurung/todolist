import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="bg-gray-300 shadow-xl p-4">
      <nav>
        <ul className="flex gap-4 list-none">
          <li>
            <NavLink to="/" className="font-semibold cursor-pointer">
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/add" className="font-semibold cursor-pointer">
              Add Todo
            </NavLink>
          </li>

          <li>
            <NavLink to="/list" className="font-semibold cursor-pointer">
              Todos
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
