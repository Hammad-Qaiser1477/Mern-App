import { useLocation } from "react-router-dom";

function StudentDetail() {
  const location = useLocation();
  let student = location.state;

  return (
    <>
      <style>
        {`
          .detail-container {
            max-width: 400px;
            margin: 40px auto;
            padding: 20px;
            border: 2px solid #ccc;
            border-radius: 10px;
            background-color: #fefefe;
            font-family: Arial, sans-serif;
            box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
          }
          h2 {
            text-align: center;
            margin-bottom: 20px;
            color: #333;
          }
          p {
            font-size: 15px;
            margin: 10px 0;
            color: #555;
          }
          b {
            color: #000;
          }
        `}
      </style>

      <div className="detail-container">
        <h2>Student Details</h2>
        <p>
          <b>Full Name: </b>
          {student.fullname}
        </p>
        <p>
          <b>Email: </b>
          {student.email}
        </p>
        <p>
          <b>Phone Number: </b>
          {student.phone}
        </p>
        <p>
          <b>Grade: </b>
          {student.grade}
        </p>
      </div>
    </>
  );
}

export default StudentDetail;
