import { useState } from "react";
import "./HomePage.css";

function HomePage() {
  const [isLight, setIsLight] = useState(true);

  const handleModeChange = () => {
    setIsLight(!isLight);
  };

  return (
    <div
      id="body"
      className={`page ${isLight ? "light-mode" : "dark-mode"}`}
    >
      <div className="card">
        <h1>Hello World!</h1>
        <p>Welcome to React Dark/Light Mode UI </p>
        <button id="modebtn" onClick={handleModeChange}>
          {isLight ? "Night Mode" : "Light Mode"}
        </button>
      </div>
    </div>
  );
}

export default HomePage;
