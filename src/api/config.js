// ===== كل مسارات الـ API في مكان واحد =====
// لو اسم endpoint اتغير في الـ .NET، نعدّله هنا بس وباقي المشروع يفضل شغال.
// ⚠️ المسارات دي افتراضية لحد ما نشوف الـ Swagger الحقيقي بتاعك.
export const ENDPOINTS = {
     auth: {
    login: '/Auth/login',
    adminLogin: '/Auth/admin-login',
    register: '/Auth/register',
    forgotPassword: '/Auth/forgot-password',
    verifyCode: '/Auth/verify-code',
  },
  contact: '/contact',                  // POST  رسالة "تواصل معنا"
  // فئات الداشبورد: 3-5 / 5-8 / 8-12 / special-needs
  dashboard: (ageGroup) => `/dashboard/${ageGroup}`, // GET
};
