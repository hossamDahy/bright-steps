import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx';
import UserHomePage from './pages/UserHomePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

// لو الـ API رجّع 401 (التوكن انتهى)، client.js بيطلق الحدث ده، وإحنا بنحوّل المستخدم لصفحة الدخول.
function AuthWatcher() {
  const navigate = useNavigate();
  useEffect(() => {
    const onUnauthorized = () => navigate('/login', { replace: true });
    window.addEventListener('auth:unauthorized', onUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', onUnauthorized);
  }, [navigate]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthWatcher />
      <Routes>
        {/* صفحات عامة */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* للمستخدم المسجّل (ولي الأمر) */}
        <Route path="/home" element={<ProtectedRoute><UserHomePage /></ProtectedRoute>} />

        {/* للأدمن فقط: role="Admin"، ولو مش مسجّل يروح لدخول الأدمن مش المستخدم */}
        <Route path="/dashboard" element={<Navigate to="/dashboard/3-5" replace />} />
        <Route
          path="/dashboard/:ageGroup"
          element={<ProtectedRoute role="Admin" loginPath="/admin/login"><DashboardPage /></ProtectedRoute>}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
