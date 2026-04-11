import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';
import Navbar from '../components/Navbar';
import LoginPage from '../pages/LoginPage';
import StudentsPage from '../pages/StudentsPage';
import AddStudentPage from '../pages/AddStudentPage';
import EditStudentPage from '../pages/EditStudentPage';

function Layout() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/students"         element={<StudentsPage />} />
            <Route path="/students/add"      element={<AddStudentPage />} />
            <Route path="/students/edit/:id" element={<EditStudentPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/students" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default function AppRouter() {
  const { isAuthenticated } = useAuth();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
