import { NavLink } from "react-router";
import logo from "../assets/logo.png";
import Footer from "./Footer";

export default function Navbar({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F0E9DD]">
      {/* Header */}
      <div className="flex items-center gap-6 p-4 border-b border-gray-400">
        <img src={logo} alt="logo" className="w-20 h-20" />

        <h1 className="flex-1 text-3xl text-center">
          Apartment Rental Website
        </h1>
      </div>

      {/* Sidebar + Routes */}
      <div className="flex flex-1">
        <nav className="bg-[#F0E9DD] flex flex-col gap-6 p-6 w-56 border-r border-gray-400">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-item ${isActive ? "bg-red-200" : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/apartments"
            className={({ isActive }) =>
              `nav-item ${isActive ? "bg-red-200" : ""}`
            }
          >
            Apartments
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav-item ${isActive ? "bg-red-200" : ""}`
            }
          >
            About
          </NavLink>
        </nav>
        <div className="flex-1 min-w-0">{children}</div>
      </div> 

       {/* Footer */}
      <Footer />
    </div>
  );
}
