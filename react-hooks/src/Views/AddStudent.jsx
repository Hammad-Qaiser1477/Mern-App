import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddStudent() {
  const navigate = useNavigate();
  const [student, setStudent] = useState({
    fullname: "",
    email: "",
    phone: "",
    grade: "",
  });

  const handleInputChanges = (e) => {
    let { name, value } = e.target;
    setStudent({
      ...student,
      [name]: value,
    });
  };

  const handleButtonClick = () => {
    navigate("/stddetail", {
      state: student,
    });
  };

  return (
    <>
      <style>
        {`
          .form-container {
            max-width: 400px;
            margin: 40px auto;
            padding: 20px;
            border: 2px solid #ccc;
            border-radius: 10px;
            background-color: #f9f9f9;
            font-family: Arial, sans-serif;
          }
          h1 {
            text-align: center;
            margin-bottom: 20px;
            color: #333;
          }
          label {
            font-weight: bold;
            display: block;
            margin-bottom: 8px;
            color: #555;
          }
          input {
            width: 100%;
            padding: 8px;
            margin-bottom: 16px;
            border: 1px solid #aaa;
            border-radius: 5px;
            font-size: 14px;
          }
          button {
            width: 100%;
            padding: 10px;
            font-size: 16px;
            font-weight: bold;
            background-color: #4CAF50;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          }
          button:hover {
            background-color: #45a049;
          }
        `}
      </style>

      <div className="form-container">
        <h1>Add Student</h1>
        <label>
          Student Name <br />
          <input
            type="text"
            name="fullname"
            value={student.fullname}
            onChange={handleInputChanges}
          />
        </label>
        <label>
          Email Address <br />
          <input
            type="text"
            name="email"
            value={student.email}
            onChange={handleInputChanges}
          />
        </label>
        <label>
          Phone Number <br />
          <input
            type="text"
            name="phone"
            value={student.phone}
            onChange={handleInputChanges}
          />
        </label>
        <label>
          Grade <br />
          <input
            type="text"
            name="grade"
            value={student.grade}
            onChange={handleInputChanges}
          />
        </label>
        <button onClick={handleButtonClick}>Add Student</button>
      </div>
    </>
  );
}

export default AddStudent;
