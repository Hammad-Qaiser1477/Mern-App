import { Table, TableBody, TableCell, TableHead, TableRow, Container, TableContainer, Paper } from "@mui/material";
import "./DisplayTrip.css";

function DisplayTrip({ TripList }) {
  return (
    <Container className="display-container">
      <h2>Planned Trips</h2>
      { !TripList || TripList.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "18px", fontWeight: "500" }}>No Trips Yet</p>
      ) : (
        <TableContainer component={Paper} className="table-container">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Destination</TableCell>
                <TableCell>Travel Date</TableCell>
                <TableCell>Budget</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {TripList.map((t, index) => (
                <TableRow key={index}>
                  <TableCell>{t.destination}</TableCell>
                  <TableCell>{t.travelDate}</TableCell>
                  <TableCell>{t.budget}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}

export default DisplayTrip;
