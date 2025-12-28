import { useState } from "react";
import "./AddStudent.css";

function AddStudent() {
  const [student, setStudent] = useState({
    fullname: "",
    email: "",
    phone: "",
    grade: ""
  });

  const [studentList, setStudentList] = useState([]);

  const handleInputChanges = (e) => {
    const { name, value } = e.target;
    setStudent({
      ...student,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStudentList([...studentList, student]);
    setStudent({
      fullname: "",
      email: "",
      phone: "",
      grade: ""
    });
  };

  return (
    <div className="form-container">
      <h1 className="form-title">Add Student</h1>

      <form onSubmit={handleSubmit} className="student-form">
        <label>
          Full Name
          <input
            type="text"
            name="fullname"
            value={student.fullname}
            onChange={handleInputChanges}
            placeholder="Enter full name"
            required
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
            required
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
            required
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
            required
          />
        </label>

        <button type="submit" className="submit-btn">Add Student</button>
      </form>

      {/* Stylish student list section */}
      <div className="student-list">
        <h2 className="list-title">Student List</h2>
        {studentList.length === 0 ? (
          <p className="empty-msg">No students added yet.</p>
        ) : (
          <div className="card-grid">
            {studentList.map((s, index) => (
              <div key={index} className="student-card">
                <h3>{s.fullname}</h3>
                <p><strong>Email:</strong> {s.email}</p>
                <p><strong>Phone:</strong> {s.phone}</p>
                <p><strong>Grade:</strong> {s.grade}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AddStudent;
