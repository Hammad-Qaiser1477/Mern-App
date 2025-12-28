import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./assets/Components/NavBar";
import CounterPage from "./assets/views/CounterPage";
import DisplayUsers from "./assets/views/DisplayUsers";
import "./assets/views/CounterPage.css";
import "./assets/Components/NavBar.css";


function App() {
  return (
    <Router>
      <NavBar />
      <Routes>

        <Route path="/counter" element={<CounterPage />} />
        <Route path="/users" element={<DisplayUsers />} />
      </Routes>
    </Router>
  );
}

export default App;
