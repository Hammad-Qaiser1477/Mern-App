import { useState } from "react";
import { TextField, Button, Container } from "@mui/material";
import "./TrpsForm.css";

function TrpsForm({ TripList, setTripList }) {
  const [trip, setTrip] = useState({ destination: "", travelDate: "", budget: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrip(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTrip = () => {
    if (trip.destination && trip.travelDate && trip.budget) {
      setTripList([...TripList, trip]);
      setTrip({ destination: "", travelDate: "", budget: "" });
    } else {
      alert("Please fill all the fields");
    }
  };

  return (
    <Container>
      <div className="form-container">
        <h2>Plan Your Trip</h2>
        <div className="form-row">
          <TextField label="Destination" name="destination" value={trip.destination} onChange={handleChange} />
          <TextField className="travel-date-field"  name="travelDate" type="date" InputLabelProps={{ shrink: true }} value={trip.travelDate} onChange={handleChange} />
          <TextField label="Budget" name="budget" type="number" value={trip.budget} onChange={handleChange} />
          <Button className="add-button" variant="contained" onClick={handleAddTrip}>Add</Button>
        </div>
      </div>
    </Container>
  );
}

export default TrpsForm;
