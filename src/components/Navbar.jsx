import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/students">🎓 Student Management</Link>
      </div>
      <div className="navbar-links">
        <Link to="/students">All Students</Link>
        <Link to="/students/add">+ Add Student</Link>
        <button className="btn btn-logout" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
