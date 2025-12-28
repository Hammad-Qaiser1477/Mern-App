import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">Assignment</div>
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-item">Home</Link>
          </li>
          <li>
            <Link to="/AddStudent" className="nav-item">Add-Std</Link>
          </li>
          <li>
            <Link to="/User" className="nav-item">User</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
