import { Navigate } from 'react-router-dom';
import { authService } from '../api/authService.js';

// حارس الصفحات:
//  - مفيش تسجيل دخول (أو التوكن انتهى) → صفحة الدخول (loginPath).
//  - role محدد والمستخدم دوره مختلف → /home.
// ⚠️ ده إخفاء للواجهة بس. اللي بيمنع فعلاً هو الـ .NET بـ [Authorize(Roles = "Admin")] على endpoints الأدمن.
export default function ProtectedRoute({ children, role, loginPath = '/login' }) {
  if (!authService.isAuthenticated()) return <Navigate to={loginPath} replace />;
  if (role && !authService.hasRole(role)) return <Navigate to="/home" replace />;
  return children;
}
