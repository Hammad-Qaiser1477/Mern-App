import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import AddStudent from "./Views/AddStudent";
import HomePage from "./Views/HomePage";
import NotFound from "./Views/NotFound";
import Navbar from "./Components/Navbar";
import StudentDetail from "./Views/StudentDetail";
import User from "./Views/User";

function App() {
  return ( 
    <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/AddStudent" element={<AddStudent/>}/>
          <Route path="/StudentDetail" element={<StudentDetail/>}/>
          <Route path="/User/:id/:name" element={<User/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App;

