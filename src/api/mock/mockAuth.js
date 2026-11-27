import { ApiError } from '../client.js';

// ===== باك اند وهمي للمصادقة (للتطوير فقط) =====
// بيحاكي نفس شكل رد الـ .NET: { token, user }, وبيرمي نفس ApiError،
// فالشاشات ما بتحسش بأي فرق، وساعة الربط الحقيقي مش هنغيّر ولا سطر فيها.
// المستخدمين بيتخزنوا في localStorage علشان التسجيل ثم الدخول يشتغلوا فعلاً.
// ⚠️ الباسورد هنا نص عادي لأنه تجريبي، في الباك اند الحقيقي لازم يتخزن مُشفّر (hash).

const KEY = 'bs_mock_users';
const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms)); // نحاكي زمن الشبكة علشان نشوف حالة "Loading"

// حساب أدمن جاهز للتجربة
const seedAdmin = { id: 1, fullName: 'Admin', email: 'admin@brightsteps.com', password: 'Admin@123', role: 'Admin' };

const readUsers = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? [seedAdmin]; } catch { return [seedAdmin]; }
};
const writeUsers = (users) => localStorage.setItem(KEY, JSON.stringify(users));

// نرجّع المستخدم بدون الباسورد (زي ما الـ API الحقيقي هيعمل)
const toSession = ({ password, ...user }) => ({ token: `mock-jwt-${user.id}`, user });

async function loginAs(role, { email, password }) {
  await delay();
  const found = readUsers().find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role
  );
  // رسالة عامة: ما نقولش هل الإيميل غلط ولا الباسورد (أمان)
  if (!found) throw new ApiError('Invalid email or password.', 401);
  return toSession(found);
}

export const mockAuth = {
  login: (c) => loginAs('User', c),
  adminLogin: (c) => loginAs('Admin', c),

  async register({ fullName, email, password }) {
    await delay();
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      // نفس شكل أخطاء ASP.NET: مفتاح بحرف كبير ومصفوفة رسائل
      throw new ApiError('Registration failed.', 409, { Email: ['This email is already registered.'] });
    }
    users.push({ id: Date.now(), fullName, email, password, role: 'User' });
    writeUsers(users);
    return null;
  },

  async forgotPassword() {
    await delay();
    return null;
  },
};
