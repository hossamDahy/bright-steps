import { useState } from 'react';

// أخطاء ASP.NET بتيجي بمفاتيح كبيرة { Email: [...] }، وإحنا بنحوّلها لـ { email: '...' } علشان تطابق أسماء الحقول.
function normalizeErrors(errors) {
  if (!errors) return {};
  return Object.fromEntries(
    Object.entries(errors).map(([k, v]) => [k.charAt(0).toLowerCase() + k.slice(1), Array.isArray(v) ? v[0] : v])
  );
}

// Hook مشترك لكل الفورمز: بيدير حالة التحميل والخطأ العام وأخطاء الحقول.
// فايدته: بدل ما نكرر نفس try/catch في 4 صفحات، بنكتبه مرة واحدة هنا.
export function useSubmit(action) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const submit = async (...args) => {
    setLoading(true);
    setError('');
    setFieldErrors({});
    try {
      const data = await action(...args);
      return { ok: true, data };
    } catch (err) {
      setError(err.message);
      setFieldErrors(normalizeErrors(err.errors));
      return { ok: false };
    } finally {
      setLoading(false); // يتنفذ في الحالتين: نجاح أو فشل
    }
  };

  return { loading, error, fieldErrors, setFieldErrors, submit };
}
