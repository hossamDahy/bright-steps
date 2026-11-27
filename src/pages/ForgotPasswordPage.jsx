import { useState } from 'react';
import { Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import Field from '../components/auth/Field.jsx';
import { useSubmit } from '../hooks/useSubmit.js';
import { authService } from '../api/authService.js';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { loading, error, fieldErrors, submit } = useSubmit(authService.forgotPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submit({ email });
    if (result.ok) setSent(true);
  };

  return (
    <AuthLayout title="Reset Password" subtitle="Type in the email address that you use to log in to Bright Steps" image="/images/auth-reset.png">
      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <Field icon={Mail} type="email" name="email" placeholder="Email" autoComplete="email"
               value={email} onChange={(e) => setEmail(e.target.value)} error={fieldErrors.email} required />
        {error && <p role="alert" className="auth__alert auth__alert--error">{error}</p>}
        {/* رسالة عامة ما بتأكدش هل الإيميل موجود ولا لأ (ممارسة أمان: ما نكشفش مين مسجّل) */}
        {sent && <p role="status" className="auth__alert auth__alert--success">If this email is registered, a reset link has been sent.</p>}
        <button type="submit" className="btn btn--primary auth__submit" disabled={loading}>
          {loading ? 'Sending...' : 'Submit'}
        </button>
      </form>
    </AuthLayout>
  );
}
