import { Link } from "react-router-dom";
import "./NavBar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Employees</div>
      <ul className="menu">
        <li><Link to="/" className="nav-link">Add Employee</Link></li>
        <li><Link to="/displayemp" className="nav-link">Display Employee</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
