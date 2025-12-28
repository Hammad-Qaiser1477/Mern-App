import { useEffect, useState } from "react";
import axios from "axios";
import "./DisplayEmp.css";

function DisplayEmp() {
  const apiUrl = "http://localhost:3005/employee";

  const [emp, setEmp] = useState([]);
  const [alert, setAlert] = useState({ success: true, message: "" });

  const fetchEmp = async () => {
    try {
      const res = await axios.get(apiUrl);
      console.log("API RESPONSE:", res.data);

      const employees = res.data.employee || [];
      setEmp(employees);

      if (employees.length === 0) {
        setAlert({ success: false, message: "No Employees Found" });
      } else {
        setAlert({ success: true, message: "" });
      }
    } catch (err) {
      console.log(err);
      setAlert({ success: false, message: "Failed to fetch employees" });
      setEmp([]);
    }
  };

  useEffect(() => {
    fetchEmp();
  }, []);

  return (
    <div className="display-emp-container">

      {alert.message && (
        <div className={`alert ${alert.success ? "success" : "error"}`}>
          {alert.message}
        </div>
      )}

      <h2>Employee List</h2>

      <table className="emp-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Leave Balance</th>
          </tr>
        </thead>

        <tbody>
          {Array.isArray(emp) && emp.length > 0 ? (
            emp.map((e) => (
              <tr key={e._id || e.id}>
                <td>{e.name}</td>
                <td>{e.age}</td>
                <td>{e.email}</td>
                <td>{e.contact}</td>
                <td>{e.designation}</td>
                <td>{e.salary}</td>
                <td>{e.leave_balance}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No Employees Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DisplayEmp;
