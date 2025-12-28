function StudentsPage() {
  let studentsList = [
    { name: "Radhe Mohan", age: 61, attendance: "84.1", percent: 38.2 },
    { name: "Gabbar", age: 21, attendance: "88.6", percent: 68.2 },
    { name: "Crime Master GOGo", age: 15, attendance: "85.3", percent: 90.2 },
    { name: "Kallu Mahraj", age: 31, attendance: "88.4", percent: 31 },
    { name: "Chapri", age: 18, attendance: "82.2", percent: 78.8 },
    { name: "Sharnata", age: 16, attendance: "83.5", percent: 58.1 },
    { name: "Mohan Piyare", age: 21, attendance: "87.7", percent: 62.7 },
  ];
  return (
    <>
      <h3>Student Details</h3>
      <table border={1}>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Attendance</th>
          <th>Percentage</th>
        </tr>
        {studentsList.map((students) => {
          return (
            <tr>
              <td>{students.name}</td>
              <td
                style={{
                  backgroundColor:
                    students.age < 18 ? "lightskyblue" : "lightseagreen",
                }}
              >
                {students.age}
              </td>
              <td>{students.attendance}</td>
              <td style={{ color:"darksalmon", backgroundColor: students.percent < 40 ? "red" :  students.percent < 80? "cyan" : "yellow", }} >
                {students.percent}
              </td>
            </tr>
          );
        })}
      </table>
    </>
  );
}
export default StudentsPage