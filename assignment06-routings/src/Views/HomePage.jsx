import { useState } from "react";

function HomePage() {
  const [isLight, setIsLight] = useState(true);

  const handleModeChange = () => {
    setIsLight(!isLight);
  };

  return (
    <>
    <style>
    {`
    .page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition: all 0.6s ease;
  font-family: "Poppins", sans-serif;
}

/* Light Mode */
.light-mode {
  background: linear-gradient(135deg, #e3f2fd, #f9f9f9);
  color: #1a1a1a;
}

/* Dark Mode */
.dark-mode {
  background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
  color: #f5f5f5;
}

.title {
  font-size: 2.5rem;
  margin-bottom: 20px;
  letter-spacing: 1px;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.3);
}

#modeBtn {
  background: #007bff;
  border: none;
  color: white;
  font-size: 1rem;
  padding: 12px 25px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.4s;
  box-shadow: 0px 3px 10px rgba(0, 123, 255, 0.4);
}

#modeBtn:hover {
  background: #0056b3;
  transform: scale(1.05);
}

    
    `}
    </style>
    <div
      id="body"
      className={`page ${isLight ? "light-mode" : "dark-mode"}`}
    >
      <h1 className="title">Hello World!</h1>
      <button id="modeBtn" onClick={handleModeChange}>
        {isLight ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
    </>
  );
}



export default HomePage;
