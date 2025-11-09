import { useState,useEffect } from "react";
import axios from "axios";

function UserList() {
    const [users,setUsers] = useState([]);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/comments")
        .then((res) => setUsers(res.data));
    },[]);


    return (
        <div>
            <h3>Users via Axios</h3>
            <ul>
                {users.map((user) => (
                    <li key={user.id}> {user.name} </li>
                ))}
            </ul>
        </div>
    );
}


export default UserList















