import { useParams } from "react-router-dom";
function User() {
    let { id, name } = useParams();
    return (
        <>
        <h1>User</h1>
        <h2>ID:{id}</h2>
        <h2>Name:{name}</h2>
        </>
    );
}

export default User;

// For example
// http://localhost:5173/user/101/Hammad