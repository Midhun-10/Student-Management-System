import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getAllStudentsApi, deleteStudentApi } from '../services/api';
import Loader from '../components/Loader';

export default function StudentsPage() {
  const location = useLocation();
  const [students, setStudents]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [successMsg, setSuccess]    = useState(location.state?.success || '');
  const [search, setSearch]         = useState('');

  const fetchStudents = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const res = await getAllStudentsApi();
      setStudents(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch students.');
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);

  useEffect(() => {
    if (successMsg) { const t = setTimeout(() => setSuccess(''), 3500); return () => clearTimeout(t); }
  }, [successMsg]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeletingId(id); setError('');
    try {
      await deleteStudentApi(id);
      setStudents((prev) => prev.filter((s) => s._id !== id));
      setSuccess(`"${name}" deleted successfully.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete student.');
    } finally { setDeletingId(null); }
  };

  const filtered = students.filter(({ name, email, roll_no }) => {
    const q = search.toLowerCase();
    return name.toLowerCase().includes(q) || email.toLowerCase().includes(q) || roll_no.toLowerCase().includes(q);
  });

  if (loading) return <div className="page-wrapper"><Loader text="Fetching students…" /></div>;

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1>Students <span className="badge">{students.length}</span></h1>
        <Link to="/students/add" className="btn btn-primary">+ Add Student</Link>
      </div>

      {error      && <div className="alert alert-error">{error}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="search-bar">
        <input type="text" placeholder="Search by name, email, or roll no…"
          value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          {search ? 'No students match your search.' : 'No students yet — add your first one!'}
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th><th>Roll No</th><th>Name</th><th>Age</th><th>Email</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s._id}>
                  <td>{i + 1}</td>
                  <td><span className="badge-roll">{s.roll_no}</span></td>
                  <td>{s.name}</td>
                  <td>{s.age}</td>
                  <td>{s.email}</td>
                  <td className="actions-cell">
                    <Link to={`/students/edit/${s._id}`} className="btn btn-sm btn-edit">Edit</Link>
                    <button className="btn btn-sm btn-delete"
                      onClick={() => handleDelete(s._id, s.name)}
                      disabled={deletingId === s._id}>
                      {deletingId === s._id ? '…' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
