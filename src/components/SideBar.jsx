import { useState } from "react";
import { NavLink } from "react-router";

function SideBar() {
  const link = ({ isActive }) => isActive;
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/favourites">Favourites</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  );
}

export default SideBar;
