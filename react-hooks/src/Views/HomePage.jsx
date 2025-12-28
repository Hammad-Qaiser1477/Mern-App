function HomePage() {
  let isLight = true;
  const handleModeChange = () => {
    let body = document.getElementById("body");
    let button = document.getElementById("modeBtn");
    if (isLight) {
      body.style.backgroundColor = "black";
      body.style.color = "white";
      button.innerText = "Light Mode";
      isLight = false;
    } else {
      body.style.backgroundColor = "White";
      body.style.color = "Black";
      button.innerText = "Dark Mode";
      isLight = true;
    }
  };

  return (
    <>
      <div
        id="body"
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <h1>Hello 2309C1</h1>
        <button id="modeBtn" onClick={handleModeChange}>Drak Mode</button>
      </div>
    </>
  );
}
export default HomePage;
