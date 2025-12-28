import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/NavBar";
import AddEmp from "./Views/AddEmp";
import DisplayEmp from "./Views/DisplayEmp";


function Appp() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<AddEmp />} />
        <Route path="/displayemp" element={<DisplayEmp/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default Appp;
