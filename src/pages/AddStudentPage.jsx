import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { addStudentApi } from '../services/api';

const INITIAL = { name: '', age: '', email: '', roll_no: '' };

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

export default function AddStudentPage() {
  const navigate = useNavigate();
  const [form, setForm]               = useState(INITIAL);
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError]       = useState('');
  const [loading, setLoading]         = useState(false);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setFieldErrors((p) => ({ ...p, [e.target.name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate(form);
    if (Object.keys(errors).length) { setFieldErrors(errors); return; }
    setLoading(true);
    try {
      await addStudentApi({ ...form, age: Number(form.age) });
      navigate('/students', { state: { success: `Student "${form.name}" added successfully!` } });
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to add student.');
    } finally { setLoading(false); }
  };

  return (
    <div className="page-wrapper">
      <div className="form-page">
        <div className="form-page-header">
          <Link to="/students" className="back-link">← Back to Students</Link>
          <h1>Add New Student</h1>
        </div>

        {apiError && <div className="alert alert-error">{apiError}</div>}

        <form onSubmit={handleSubmit} noValidate className="student-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name <span className="required">*</span></label>
              <input id="name" name="name" type="text" value={form.name} onChange={handleChange}
                placeholder="e.g. John Doe" className={fieldErrors.name ? 'input-error' : ''} />
              {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="age">Age <span className="required">*</span></label>
              <input id="age" name="age" type="number" value={form.age} onChange={handleChange}
                placeholder="e.g. 20" min="1" max="120" className={fieldErrors.age ? 'input-error' : ''} />
              {fieldErrors.age && <span className="field-error">{fieldErrors.age}</span>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email <span className="required">*</span></label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                placeholder="e.g. john@example.com" className={fieldErrors.email ? 'input-error' : ''} />
              {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="roll_no">Roll Number <span className="required">*</span></label>
              <input id="roll_no" name="roll_no" type="text" value={form.roll_no} onChange={handleChange}
                placeholder="e.g. CS2024001" className={fieldErrors.roll_no ? 'input-error' : ''} />
              {fieldErrors.roll_no && <span className="field-error">{fieldErrors.roll_no}</span>}
            </div>
          </div>
          <div className="form-actions">
            <Link to="/students" className="btn btn-secondary">Cancel</Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Adding…' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
