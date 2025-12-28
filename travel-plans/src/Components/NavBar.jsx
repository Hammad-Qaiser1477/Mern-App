import { Link } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
  return (
    <nav>
      <ul>
        <li><Link to="/tripsform">Trips Form</Link></li>
        <li><Link to="/displaytrip">Display Trip</Link></li>
      </ul>
    </nav>
  );
}

export default NavBar;
