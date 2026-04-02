import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

function AdminPanel() {
    const [users, setUsers] = useState([]);
    const [librarians, setLibrarians] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const token = JSON.parse(localStorage.getItem('user'))?.accessToken;
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const usersRes = await axios.get(`${API_BASE}/users`, config);
            const librariansRes = await axios.get(`${API_BASE}/librarians`, config);

            setUsers(usersRes.data);
            setLibrarians(librariansRes.data);
        } catch (error) {
            console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    const makeLibrarian = async (userId) => {
        try {
            const token = JSON.parse(localStorage.getItem('user'))?.accessToken;
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.post(`${API_BASE}/librarians/${userId}`, {}, config);
            alert('User promoted to Librarian');
            fetchData();
        } catch (error) {
            alert('Failed to promote user');
        }
    };

    if (loading) return <div>Loading Admin Panel...</div>;

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold mb-4">Users ({users.length})</h2>
                    <div className="overflow-auto max-h-96">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-2">Name</th>
                                    <th className="p-2">Role</th>
                                    <th className="p-2">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user.id} className="border-b hover:bg-gray-50">
                                        <td className="p-2">{user.name}</td>
                                        <td className="p-2">{user.role}</td>
                                        <td className="p-2">
                                            {user.role === 'USER' && (
                                                <button
                                                    onClick={() => makeLibrarian(user.id)}
                                                    className="text-sm bg-blue-500 text-white px-2 py-1 rounded"
                                                >
                                                    Promote
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold mb-4">Librarians ({librarians.length})</h2>
                    <ul className="list-disc pl-5">
                        {librarians.map(lib => (
                            <li key={lib.id} className="mb-2">
                                {lib.user ? lib.user.name : 'Unknown'} (Status: {lib.status})
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default AdminPanel;
