// قراءة محتوى الـ JWT في المتصفح. ⚠️ ده مجرد "قراءة" (الـ payload مش مشفّر أصلاً)، مش تحقق من صحة التوقيع.
// التحقق الحقيقي بيحصل في الـ .NET، والفرونت بيستخدم المحتوى للعرض والتوجيه بس.
const MS = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/'; // أسماء claims اللي ASP.NET Identity بيستخدمها افتراضياً

export function decodeJwt(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); // base64url → base64
    const bytes = atob(base64).split('').map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
    return JSON.parse(decodeURIComponent(bytes)); // decodeURIComponent علشان الأسماء العربي تتقرأ صح
  } catch {
    return null; // مش JWT (مثلاً توكن الوضع التجريبي)
  }
}

const firstDefined = (payload, ...keys) => keys.map((k) => payload[k]).find((v) => v !== undefined);

// نطلع بيانات المستخدم من الـ claims، بأسمائها القياسية وأسماء Microsoft.
export function userFromToken(token) {
  const p = decodeJwt(token);
  if (!p) return null;
  const roles = firstDefined(p, 'role', 'roles', `${MS}role`) ?? [];
  return {
    id: firstDefined(p, 'sub', 'nameid', `${MS}nameidentifier`),
    fullName: firstDefined(p, 'fullName', 'name', 'unique_name', `${MS}name`),
    email: firstDefined(p, 'email', `${MS}emailaddress`),
    roles: Array.isArray(roles) ? roles : [roles],
  };
}

// exp بالثواني. لو التوكن انتهى نعتبر المستخدم غير مسجّل بدل ما ننتظر 401 من السيرفر.
export function isTokenExpired(token) {
  const p = decodeJwt(token);
  return Boolean(p?.exp) && p.exp * 1000 <= Date.now();
}
