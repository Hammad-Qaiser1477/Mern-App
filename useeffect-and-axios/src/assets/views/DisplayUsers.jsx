import axios from "axios";
import { useEffect, useState } from "react";

function DisplayUsers() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            let res = await axios.get("https://jsonplaceholder.typicode.com/users");
            console.log(res.data);
            setUsers(res.data);
        } catch (err) {
            console.log(err)
        }
    };
    const thStyle = {
        padding: "12px 15px",
        fontSize: "16px",
        textAlign: "Center",
        borderBottom: "2px solid #ddd"
    };
    const tdStyle = {
        padding: "10px 12px",
        color: "#333",
        backgroundColor: "#fff",
        borderBottom: "1px solid #eee"
    };
    return (
        <>
            <div style={{
                fontFamily: "Poppins, sans-serif",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                backgroundColor: "#f7f9fc",
                minHeight: "100vh",
                padding: "30px"
            }}>
                <h2 style={{
                    color: "#2c3e50",
                    marginBottom: "20px",
                    borderBottom: "3px solid #3498db",
                    paddingBottom: "5px"
                }}>
                    Users List
                </h2>
                <table style={{
                    borderCollapse: "collapse",
                    width: "90%",
                    backgroundColor: "white",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    borderRadius: "10px",
                    overflow: "hidden"
                }}>
                    <thead style={{ backgroundColor: "#3498db", color: "white" }}>
                        <tr>
                            <th style={thStyle}>User Name</th>
                            <th style={thStyle}>Phone</th>
                            <th style={thStyle}>Email</th>
                            <th style={thStyle}>City</th>
                            <th style={thStyle}>Company</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} style={{ textAlign: "center" }}>
                                <td style={tdStyle}>{user.name}</td>
                                <td style={tdStyle}>{user.phone}</td>
                                <td style={tdStyle}>{user.email}</td>
                                <td style={tdStyle}>{user.address.city}</td>
                                <td style={tdStyle}>{user.company.name}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default DisplayUsers;