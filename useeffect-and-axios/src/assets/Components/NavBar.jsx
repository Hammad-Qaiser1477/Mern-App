import { Link } from "react-router-dom";
import "./NavBar.css"; // optional if you want to style it

function NavBar() {
  return (
    <>
      <nav className="navbar">
        <h2 className="logo">Assignment</h2>
        <ul className="nav-links">
          <li><Link to="/counter">Counter</Link></li>
          <li><Link to="/users">Display Users</Link></li>
        </ul>
      </nav>
    </>
  );
}

export default NavBar;
