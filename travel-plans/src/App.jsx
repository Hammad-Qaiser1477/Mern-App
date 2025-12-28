import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DisplayTrip from "./Views/DisplayTrip";
import TrpsForm from "./Views/TrpsForm";
import NavBar from "./Components/NavBar";

function App() {
  const [TripList, setTripList] = useState([]); // ✅ Shared state

  return ( 
    <Router>
      <NavBar />
      <Routes>
        <Route path="/tripsform" element={<TrpsForm TripList={TripList} setTripList={setTripList} />} />
        <Route path="/DisplayTrip" element={<DisplayTrip TripList={TripList} />} />
      </Routes>
    </Router>
  );
}

export default App;
