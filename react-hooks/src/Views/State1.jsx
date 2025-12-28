import { useState } from "react";

function State1() {
  const [name, setName] = useState("Hammad");
  const [email, setEmail] = useState("Hammad@gmail.com");
  const [isDark, setisDark] = useState(true);

  const changesValues = () => {
    setName(prevName => (prevName === "Hammad" ? "Hafiz Hammad" : "Hammad"));
    setEmail(prevMail => (prevMail === "Hammad@gmail.com" ? "HafizHammad696@gmail.com" : "Hammad@gmail.com"));
    setisDark(!isDark);
  }
  return (
    <>
      <div
        style={{
          background: isDark ? "black" : "wheat",
          color: isDark ? "wheat" : "black",
          height: "100vh",
        }}
      >
        <h3>Name:{name}</h3>
        <h3>Email:{email}</h3>
        <button onClick={changesValues}>Change</button>
      </div>
    </>
  );
}

export default State1;
