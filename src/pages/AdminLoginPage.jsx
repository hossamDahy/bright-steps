import AuthLayout from '../components/auth/AuthLayout.jsx';
import LoginForm from '../components/auth/LoginForm.jsx';
import { authService } from '../api/authService.js';

// الأدمن بعد الدخول يروح للداشبورد (/dashboard).
// التصميم فيه رابط "Sign up now"، ولو عايز تشيله خلّي showSignup={false}.
export default function AdminLoginPage() {
  return (
    <AuthLayout title="Admin Login" image="/images/auth-admin.png">
      <LoginForm login={authService.adminLogin} redirectTo="/dashboard" showSignup />
    </AuthLayout>
  );
}
