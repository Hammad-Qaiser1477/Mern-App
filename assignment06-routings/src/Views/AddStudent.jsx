import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddStudent.css"; // external CSS

function AddStudent() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    fullname: "",
    email: "",
    phone: "",
    grade: "",
  });

  const handleInputChanges = (e) => {
    const { name, value } = e.target;
    setStudent({
      ...student,
      [name]: value,
    });
  };

  const handleButtonClick = () => {
    navigate("/StudentDetail", { state: student });
  };

  return (
    <div className="add-student-container">
      <h1 className="form-title">Add Student</h1>
      <div className="form-box">
        <label>
          Student Name
          <input
            type="text"
            name="fullname"
            value={student.fullname}
            onChange={handleInputChanges}
            placeholder="Enter full name"
          />
        </label>
        <label>
          Email Address
          <input
            type="email"
            name="email"
            value={student.email}
            onChange={handleInputChanges}
            placeholder="Enter email"
          />
        </label>
        <label>
          Phone Number
          <input
            type="text"
            name="phone"
            value={student.phone}
            onChange={handleInputChanges}
            placeholder="Enter phone number"
          />
        </label>
        <label>
          Grade
          <input
            type="text"
            name="grade"
            value={student.grade}
            onChange={handleInputChanges}
            placeholder="Enter grade"
          />
        </label>
        <button onClick={handleButtonClick} className="submit-btn">
          Add Student
        </button>
      </div>
    </div>
  );
}

export default AddStudent;
