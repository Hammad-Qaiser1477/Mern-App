import HomePage from "./Components/HomePage";
import ResponsiveAppBar from "./Components/ResponsiveAppbar";


import About from "./views/About";
import Home from "./views/Home";
import Service from "./views/Service";
import Contact from "./views/Contact";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Router>
        <ResponsiveAppBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </>
  );
}
export default App;
