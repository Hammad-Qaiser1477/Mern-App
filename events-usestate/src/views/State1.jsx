import { useState } from "react";
import "./State1.css";

function State1() {
  const [name, setName] = useState("Hammad");
  const [email, setEmail] = useState("Hammad@gmail.com");
  const [isDark, setIsDark] = useState(true);

  const ChangesValue = () => {
    setName((prev) => (prev === "Hammad" ? "Hafiz Hammad" : "Hammad"));
    setEmail((prev) =>
      prev === "Hammad@gmail.com" ? "HafizHammad696@gmail.com" : "Hammad@gmail.com"
    );
    setIsDark(!isDark);
  };

  return (
    <div className={isDark ? "container dark" : "container light"}>
      <div className="card">
        <h2 className="title">Profile Details</h2>
        <div className="info">
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Email:</strong> {email}</p>
        </div>
        <button className="btn" onClick={ChangesValue}>
          Change Mode & Info
        </button>
      </div>
    </div>
  );
}

export default State1;
