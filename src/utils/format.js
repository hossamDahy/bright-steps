// 5000 → "5K" (نفس شكل التصميم). الـ API هيرجّع أرقام عادية، والتنسيق مسؤولية الواجهة.
export const formatCompact = (n) => new Intl.NumberFormat('en', { notation: 'compact' }).format(n);

// التاريخ بيتحسب من تاريخ اليوم بدل ما يتكتب ثابت (التصميم كان فيه تاريخ ثابت).
export const formatLongDate = (d = new Date()) =>
  d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
