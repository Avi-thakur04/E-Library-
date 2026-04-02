import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { setCredentials } from '../features/auth/authSlice';

function OAuth2Redirect() {
    const [searchParams] = useSearchParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const token = searchParams.get('token');
        const id = searchParams.get('id');
        const email = searchParams.get('email');
        const name = searchParams.get('name');
        const role = searchParams.get('role');

        if (token) {
            const userData = {
                accessToken: token,
                id: Number(id),
                email,
                name,
                role
            };

            // Save to local storage
            localStorage.setItem('user', JSON.stringify(userData));

            // Update Redux state
            dispatch(setCredentials(userData));

            // Redirect to dashboard
            navigate('/');
        } else {
            // Failed, go back to login
            navigate('/login');
        }
    }, [searchParams, dispatch, navigate]);

    return (
        <div className="flex h-screen items-center justify-center">
            <div className="text-xl font-bold">Logging you in...</div>
        </div>
    );
}

export default OAuth2Redirect;
