import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';
import Field from './Field.jsx';
import { useSubmit } from '../../hooks/useSubmit.js';

// فورم الدخول مشترك بين المستخدم والأدمن: الفرق الوحيد هي دالة الدخول (login) اللي بتتبعت كـ prop.
export default function LoginForm({ login, redirectTo = '/dashboard', showSignup = true }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const { loading, error, fieldErrors, submit } = useSubmit(login);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submit(values);
    // replace: true علشان زر الرجوع ما يرجّعش لصفحة الدخول بعد النجاح
    if (result.ok) navigate(redirectTo, { replace: true });
  };

  return (
    <form className="auth__card auth__card--bordered" onSubmit={handleSubmit} noValidate>
      {/* رسالة نجاح جاية من صفحة التسجيل (بتتبعت عبر state الراوتر) */}
      {location.state?.registered && (
        <p role="status" className="auth__alert auth__alert--success">Account created! Please sign in.</p>
      )}
      <Field icon={Mail} type="email" name="email" placeholder="Email" autoComplete="email"
             value={values.email} onChange={handleChange} error={fieldErrors.email} required />
      <Field type="password" name="password" placeholder="Password" autoComplete="current-password"
             value={values.password} onChange={handleChange} error={fieldErrors.password} required />
      <Link to="/forgot-password" className="auth__forgot">Forgot Password</Link>

      {error && <p role="alert" className="auth__alert auth__alert--error">{error}</p>}

      <button type="submit" className="btn btn--primary auth__submit" disabled={loading}>
        {loading ? 'Signing in...' : 'Login'}
      </button>
      {showSignup && (
        <p className="auth__alt">Not a member? <Link to="/register" className="auth__link">Sign up now</Link></p>
      )}
    </form>
  );
}
