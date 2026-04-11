import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getStudentByIdApi, updateStudentApi } from '../services/api';
import Loader from '../components/Loader';

function validate(form) {
  const e = {};
  if (!form.name.trim()) e.name = 'Name is required';
  if (!form.age) e.age = 'Age is required';
  else if (isNaN(form.age) || +form.age < 1 || +form.age > 120) e.age = 'Enter a valid age (1–120)';
  if (!form.email.trim()) e.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email format';
  if (!form.roll_no.trim()) e.roll_no = 'Roll number is required';
  return e;
}

export default function EditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm]               = useState({ name: '', age: '', email: '', roll_no: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError]       = useState('');
  const [loading, setLoading]         = useState(true);
  const [saving, setSaving]           = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await getStudentByIdApi(id);
        const { name, age, email, roll_no } = res.data;
        setForm({ name, age: String(age), email, roll_no });
      } catch (err) {
        setApiError(err.response?.data?.message || 'Failed to load student data.');
      } finally { setLoading(false); }
    })();
  }, [id]);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setFieldErrors((p) => ({ ...p, [e.target.name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate(form);
    if (Object.keys(errors).length) { setFieldErrors(errors); return; }
    setSaving(true);
    try {
      await updateStudentApi(id, { ...form, age: Number(form.age) });
      navigate('/students', { state: { success: `Student "${form.name}" updated successfully!` } });
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to update student.');
    } finally { setSaving(false); }
  };

  if (loading) return <div className="page-wrapper"><Loader text="Loading student data…" /></div>;

  return (
    <div className="page-wrapper">
      <div className="form-page">
        <div className="form-page-header">
          <Link to="/students" className="back-link">← Back to Students</Link>
          <h1>Edit Student</h1>
        </div>

        {apiError && <div className="alert alert-error">{apiError}</div>}

        <form onSubmit={handleSubmit} noValidate className="student-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name <span className="required">*</span></label>
              <input id="name" name="name" type="text" value={form.name} onChange={handleChange}
                className={fieldErrors.name ? 'input-error' : ''} />
              {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="age">Age <span className="required">*</span></label>
              <input id="age" name="age" type="number" value={form.age} onChange={handleChange}
                min="1" max="120" className={fieldErrors.age ? 'input-error' : ''} />
              {fieldErrors.age && <span className="field-error">{fieldErrors.age}</span>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email <span className="required">*</span></label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                className={fieldErrors.email ? 'input-error' : ''} />
              {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="roll_no">Roll Number <span className="required">*</span></label>
              <input id="roll_no" name="roll_no" type="text" value={form.roll_no} onChange={handleChange}
                className={fieldErrors.roll_no ? 'input-error' : ''} />
              {fieldErrors.roll_no && <span className="field-error">{fieldErrors.roll_no}</span>}
            </div>
          </div>
          <div className="form-actions">
            <Link to="/students" className="btn btn-secondary">Cancel</Link>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
