import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import Field from '../components/auth/Field.jsx';
import { useSubmit } from '../hooks/useSubmit.js';
import { authService } from '../api/authService.js';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirmPassword: '', phone: '' });
  const [localErrors, setLocalErrors] = useState({}); // أخطاء التحقق في الفرونت قبل ما نبعت للسيرفر
  const { loading, error, fieldErrors, submit } = useSubmit(authService.register);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  // تحقق سريع في الفرونت لتوفير طلب للسيرفر (السيرفر لازم يتحقق برضه، لأن الفرونت ممكن يتخطّى).
  const validate = () => {
    const errs = {};
    if (values.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (values.password !== values.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setLocalErrors(errs);
    if (Object.keys(errs).length) return;
    const result = await submit(values);
    // بعد النجاح نروح للدخول مع رسالة "تم إنشاء الحساب"
    if (result.ok) navigate('/login', { state: { registered: true } });
  };

  // أخطاء الفرونت أولاً، وبعدها أخطاء السيرفر
  const err = (name) => localErrors[name] || fieldErrors[name];

  return (
    <AuthLayout title="Create an Account" image="/images/auth-register.png" titleOnPanel>
      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <Field name="fullName" placeholder="Full Name" autoComplete="name" value={values.fullName} onChange={handleChange} error={err('fullName')} required />
        <Field type="email" name="email" placeholder="Email" autoComplete="email" value={values.email} onChange={handleChange} error={err('email')} required />
        <Field type="tel" name="phone" placeholder="Phone Number" autoComplete="tel" value={values.phone} onChange={handleChange} error={err('phone')} required />
        <Field type="password" name="password" placeholder="Password" autoComplete="new-password" value={values.password} onChange={handleChange} error={err('password')} required />
        <Field type="password" name="confirmPassword" placeholder="Confirm Password" autoComplete="new-password" value={values.confirmPassword} onChange={handleChange} error={err('confirmPassword')} required />
        {error && <p role="alert" className="auth__alert auth__alert--error">{error}</p>}
        <button type="submit" className="btn btn--primary auth__submit" disabled={loading}>
          {loading ? 'Creating...' : 'Register'}
        </button>
        <p className="auth__alt">Already have an account? <Link to="/login" className="auth__link">Sign in</Link></p>
      </form>
    </AuthLayout>
  );
}
