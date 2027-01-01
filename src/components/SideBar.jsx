import { NavLink } from "react-router";

function SideBar() {
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/favourites">Favourites</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  );
}

export default SideBar;
