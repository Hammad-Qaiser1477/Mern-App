import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import AddStudent from "./Views/AddStudent";
import HomePage from "./Views/HomePage";
import State1 from "./Views/State1";
import NotFound from "./Views/NotFound";
import NavBar from "./assets/Components/Navbar";
import StudentDetail from "./Views/StudentDetail";
import User from "./Views/User";
function App() {
  return (
    <>
      <Router>
      <NavBar/>  
        <Routes>

          <Route path="/" element={<HomePage />} />
          <Route path="/State1" element={<State1 />} />
          <Route path="/AddStudent" element={<AddStudent />} />
          <Route path="/stddetail" element={<StudentDetail />} />
          <Route path="/user/:id/:name" element={<User />} />
          <Route path="*" element={<NotFound />} />
        
        </Routes>
      
      </Router>
    </>
  );
}
export default App;
