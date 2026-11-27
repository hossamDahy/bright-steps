// مكان واحد لحفظ/قراءة/مسح التوكن (JWT) اللي بيرجعه الـ .NET بعد تسجيل الدخول.
// عزلناه في ملف لوحده علشان لو قررنا نغيّر التخزين (مثلاً Cookie)، نغيّر هنا بس.
// ملحوظة: localStorage مناسب لمشروع تخرج، لكن في الإنتاج الأأمن هو httpOnly Cookie.
const TOKEN_KEY = 'bs_token';
const USER_KEY = 'bs_user';

export const tokenStorage = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  getUser: () => {
    try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
  },
  save: (token, user) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user ?? null));
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};
