import AuthLayout from '../components/auth/AuthLayout.jsx';
import LoginForm from '../components/auth/LoginForm.jsx';
import { authService } from '../api/authService.js';

// المستخدم العادي (ولي الأمر) بعد الدخول يروح للصفحة الرئيسية الخاصة بيه (/home = شاشة 22).
export default function LoginPage() {
  return (
    <AuthLayout title="User Login" pill image="/images/auth-login.png">
      <LoginForm login={authService.login} redirectTo="/home" />
    </AuthLayout>
  );
}
