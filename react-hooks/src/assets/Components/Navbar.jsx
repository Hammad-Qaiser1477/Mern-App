import { Link } from "react-router-dom";

function NavBar() {
  return (
    <>
      <style>
        {`
            .navbar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: #1e1e2f;
                padding: 15px 30px;
                color: white;
                box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            }

            .logo {
                font-size: 22px;
                font-weight: bold;
                color: #ffcc00;
            }

            .nav-links {
                list-style: none;
                display: flex;
                gap: 20px;
            }

            .nav-links li a {
                text-decoration: none;
                color: white;
                font-size: 16px;
                transition: 0.3s;
            }

            .nav-links li a:hover {
                color: #ffcc00;
                border-bottom: 2px solid #ffcc00;
                padding-bottom: 3px;
            }
            `}
      </style>

      <nav className="navbar">
        <h2 className="logo">MyApp</h2>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/State1">Use State</Link>
          </li>
          <li>
            <Link to="/AddStudent">Add Student</Link>
          </li>
          <li>
            <Link to="/user">User</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default NavBar;
