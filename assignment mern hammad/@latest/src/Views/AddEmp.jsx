import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddEmp.css";

function AddEmp() {
  const apiUrl = "http://localhost:3005/employee";
  const navigate = useNavigate();

  const [emp, setEmp] = useState({
    name: "",
    age: "",
    email: "",
    contact: "",
    designation: "",
    salary: "",
    leave_balance: ""
  });

  const [alert, setAlert] = useState({
    success: true,
    message: ""
  });

  const handleInputEmpChange = (e) => {
    const { name, value } = e.target;
    setEmp((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmployeeSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(apiUrl, emp);

      console.log("API RESPONSE:", res.data);

      setAlert({
        success: true,
        message: res.data.message || "Employee Added Successfully"
      });

      setEmp({
        name: "",
        age: "",
        email: "",
        contact: "",
        designation: "",
        salary: "",
        leave_balance: ""
      });

      // Alert visible 3 sec and then navigate
      setTimeout(() => {
        setAlert({ success: true, message: "" });
        navigate("/displayemp");
      }, 3000);

    } catch (err) {
      console.log("Axios Error:", err);
      setAlert({
        success: false,
        message: err.response?.data?.message || "Something went wrong"
      });

      setTimeout(() => {
        setAlert({ success: true, message: "" });
      }, 3000);
    }
  };

  return (
    <div className="add-emp-container">

      {alert.message && (
        <div className={`alert ${alert.success ? "success" : "error"}`}>
          {alert.message}
        </div>
      )}

      <form className="emp-form" onSubmit={handleEmployeeSubmit}>

        <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" value={emp.name} onChange={handleInputEmpChange} required />
        </div>

        <div className="form-group">
          <label>Age</label>
          <input type="number" name="age" value={emp.age} onChange={handleInputEmpChange} required />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={emp.email} onChange={handleInputEmpChange} required />
        </div>

        <div className="form-group">
          <label>Contact</label>
          <input type="text" name="contact" value={emp.contact} onChange={handleInputEmpChange} required />
        </div>

        <div className="form-group">
          <label>Designation</label>
          <input type="text" name="designation" value={emp.designation} onChange={handleInputEmpChange} required />
        </div>

        <div className="form-group">
          <label>Salary</label>
          <input type="number" name="salary" value={emp.salary} onChange={handleInputEmpChange} required />
        </div>

        <div className="form-group">
          <label>Leave Balance</label>
          <input type="number" name="leave_balance" value={emp.leave_balance} onChange={handleInputEmpChange} required />
        </div>

        <button type="submit" className="submit-btn">Add Employee</button>
      </form>
    </div>
  );
}

export default AddEmp;
