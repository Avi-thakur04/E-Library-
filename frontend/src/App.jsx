import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OAuth2Redirect from './pages/OAuth2Redirect';
import Reader from './pages/Reader';
import AdminPanel from './pages/AdminPanel';
import LibrarianPanel from './pages/LibrarianPanel';

function App() {
    return (
        <>
            <Router>
                <div className="container mx-auto">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/oauth2/redirect" element={<OAuth2Redirect />} />
                        <Route path="/read" element={<Reader />} />
                        <Route path="/admin" element={<AdminPanel />} />
                        <Route path="/librarian" element={<LibrarianPanel />} />
                    </Routes>
                </div>
            </Router>
        </>
    );
}

export default App;
