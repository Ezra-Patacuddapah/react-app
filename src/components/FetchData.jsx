import { useState, useEffect } from "react";

function FetchData() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                const data = await response.json();
                setUsers(data);
            } catch (error) {
                console.log(`Error fetching users ${error}`);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div>
            <h2>Users</h2>

            {loading && <p>Loading...</p>}

            {users.slice(0, 5).map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    )
};

export default FetchData;