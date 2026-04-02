import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { signup, reset } from '../features/auth/authSlice';

function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        adminKey: ''
    });

    const { name, email, password, adminKey } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (isError) {
            alert(message);
        }

        if (isSuccess || user) {
            navigate('/');
        }

        dispatch(reset());
    }, [user, isError, isSuccess, message, navigate, dispatch]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();

        const userData = {
            name,
            email,
            password,
            adminKey
        };

        dispatch(signup(userData));
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Sign Up</h2>
                <form onSubmit={onSubmit}>
                    <div className="mb-4">
                        <label className="mb-2 block text-sm font-bold text-gray-700" htmlFor="name">
                            Name
                        </label>
                        <input
                            type="text"
                            className="w-full appearance-none rounded border px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none focus:shadow-outline"
                            id="name"
                            name="name"
                            value={name}
                            onChange={onChange}
                            placeholder="Enter your name"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="mb-2 block text-sm font-bold text-gray-700" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            className="w-full appearance-none rounded border px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none focus:shadow-outline"
                            id="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            placeholder="Enter your email"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="mb-2 block text-sm font-bold text-gray-700" htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            className="w-full appearance-none rounded border px-3 py-2 mb-3 leading-tight text-gray-700 shadow focus:outline-none focus:shadow-outline"
                            id="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            placeholder="Enter your password"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="mb-2 block text-sm font-bold text-gray-700" htmlFor="adminKey">
                            Admin Secret Key (Optional)
                        </label>
                        <input
                            type="password"
                            className="w-full appearance-none rounded border px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none focus:shadow-outline"
                            id="adminKey"
                            name="adminKey"
                            value={adminKey}
                            onChange={onChange}
                            placeholder="Enter secret key to become Admin"
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <button
                            className="w-full rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700 focus:outline-none focus:shadow-outline"
                            type="submit"
                        >
                            Sign Up
                        </button>
                    </div>
                    <div className="mt-4 text-center">
                        <p className="text-sm text-gray-600">
                            Already have an account?{' '}
                            <Link to="/login" className="font-bold text-blue-500 hover:text-blue-700">
                                Login
                            </Link>
                        </p>
                    </div>
                    <div className="mt-4 border-t pt-4">
                        <a
                            href="http://localhost:8080/oauth2/authorization/google"
                            className="flex w-full items-center justify-center gap-2 rounded border border-gray-300 bg-white px-4 py-2 font-bold text-gray-700 shadow-sm hover:bg-gray-50 hover:shadow"
                        >
                            <FcGoogle size={24} />
                            Sign up with Google
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Signup;
