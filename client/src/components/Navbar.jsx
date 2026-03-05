import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkStyle =
    "block py-2 px-3 rounded-md transition-all duration-200";

  return (
    <header
      className="w-full sticky top-0 z-50"
      style={{ backgroundColor: "var(--color-secondary)" }}
    >
      <nav className="max-w-300 mx-auto flex justify-between items-center px-4 py-4">

        {/* LOGO */}
        <NavLink to="/" className="flex items-center gap-2">
        <h1
          className="text-xl font-bold tracking-wide"
          style={{ color: "var(--color-primary)" }}
        >
          I.T HYDRAULIC
        </h1>
        </NavLink>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-6 text-sm font-medium text-white">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${linkStyle} ${
                  isActive
                    ? "text-yellow-400"
                    : "hover:text-yellow-400"
                }`
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/prices"
              className={({ isActive }) =>
                `${linkStyle} ${
                  isActive
                    ? "text-yellow-400"
                    : "hover:text-yellow-400"
                }`
              }
            >
              Prices
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/quotation"
              className={({ isActive }) =>
                `${linkStyle} ${
                  isActive
                    ? "text-yellow-400"
                    : "hover:text-yellow-400"
                }`
              }
            >
              Quotation
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/customers"
              className={({ isActive }) =>
                `${linkStyle} ${
                  isActive
                    ? "text-yellow-400"
                    : "hover:text-yellow-400"
                }`
              }
            >
              Customers
            </NavLink>
          </li>
        </ul>

        {/* MOBILE ICON */}
        <div className="md:hidden text-white">
          <button onClick={() => setOpen(!open)}>
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div
          className="md:hidden px-4 pb-4 space-y-2 text-white"
          style={{ backgroundColor: "var(--color-secondary)" }}
        >
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="block py-2 hover:text-yellow-400"
          >
            Home
          </NavLink>

          <NavLink
            to="/prices"
            onClick={() => setOpen(false)}
            className="block py-2 hover:text-yellow-400"
          >
            Prices
          </NavLink>

          <NavLink
            to="/quotation"
            onClick={() => setOpen(false)}
            className="block py-2 hover:text-yellow-400"
          >
            Quotation
          </NavLink>

          <NavLink
            to="/customers"
            onClick={() => setOpen(false)}
            className="block py-2 hover:text-yellow-400"
          >
            Customers
          </NavLink>
        </div>
      )}
    </header>
  );
}

export default Navbar;