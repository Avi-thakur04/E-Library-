import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../features/auth/authSlice';

function Dashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }

        return () => {
            dispatch(reset());
        };
    }, [user, navigate, dispatch]);

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <header className="mb-8 flex items-center justify-between rounded-lg bg-white p-6 shadow-md">
                <h1 className="text-3xl font-bold text-blue-600">E-Library Dashboard</h1>
                <div className="flex items-center gap-4">
                    <span className="font-medium text-gray-700">Welcome, {user && user.name}</span>
                    <button
                        onClick={onLogout}
                        className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
                    >
                        Logout
                    </button>
                </div>
            </header>

            <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Book List Placeholder */}
                <div className="rounded-lg bg-white p-6 shadow-md transition hover:shadow-lg">
                    <h3 className="mb-2 text-xl font-bold">Example Book Title</h3>
                    <p className="mb-4 text-gray-600">Author Name</p>
                    <button className="w-full rounded bg-blue-100 px-4 py-2 text-blue-600 hover:bg-blue-200">
                        Read Now
                    </button>
                </div>
            </section>
        </div>
    );
}

export default Dashboard;
