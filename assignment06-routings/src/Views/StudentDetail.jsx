import { useLocation } from "react-router-dom";


function StudentDetail() {
    const location = useLocation();
    const student = location.state;

    return (
        <>
            <style>
                {`
        .detail-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(135deg, #cce5ff, #e8f0fe);
  min-height: 100vh;
  padding: 50px 20px;
}

.detail-title {
  font-size: 2rem;
  font-weight: 600;
  color: #003366;
  margin-bottom: 30px;
  text-shadow: 1px 1px 3px #ccc;
}

.detail-card {
  background-color: #fff;
  padding: 30px 40px;
  border-radius: 15px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 450px;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #333;
}

.detail-card p {
  margin: 10px 0;
}

.detail-card b {
  color: #004c99;
  margin-right: 8px;
}

        
        `}
            </style>


            <div className="detail-container">
                <h2 className="detail-title">Student Details</h2>
                <div className="detail-card">
                    <p>
                        <b>Full Name:</b> {student.fullname}
                    </p>
                    <p>
                        <b>Email Address:</b> {student.email}
                    </p>
                    <p>
                        <b>Phone Number:</b> {student.phone}
                    </p>
                    <p>
                        <b>Grade:</b> {student.grade}
                    </p>
                </div>
            </div>
        </>
    );
}

export default StudentDetail;
