import { NavLink } from "react-router-dom";
import "./Navbar.css";

// Navbar component with links to Home, Browse Books, and Add Book
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        📚 Online Library
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/books" className={({ isActive }) => isActive ? "active" : ""}>
            Browse Books
          </NavLink>
        </li>
        <li>
          <NavLink to="/add-book" className={({ isActive }) => isActive ? "active" : ""}>
            Add Book
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;