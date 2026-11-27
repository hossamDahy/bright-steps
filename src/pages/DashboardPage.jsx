import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar.jsx';
import { AGE_GROUPS, STATS } from '../data/dashboardContent.js';
import { dashboardService } from '../api/dashboardService.js';
import { formatCompact, formatLongDate } from '../utils/format.js';
import '../components/dashboard/dashboard.css';

// صفحة واحدة بتخدم كل الفئات: الفئة بتيجي من الرابط (/dashboard/:ageGroup)
// والألوان بتتغير بـ data-theme، فبدل 4 نسخ من نفس الصفحة عندنا مكوّن واحد.
export default function DashboardPage() {
  const { ageGroup } = useParams();
  const group = AGE_GROUPS.find((g) => g.key === ageGroup);
  const [state, setState] = useState({ loading: true, error: '', data: null });
  const [attempt, setAttempt] = useState(0); // بنزوّده لإعادة المحاولة

  useEffect(() => {
    if (!group) return;
    // ignore: لو الأدمن غيّر الفئة قبل ما الرد يوصل، نتجاهل الرد القديم علشان ما يكتبش فوق الجديد (race condition).
    let ignore = false;
    const controller = new AbortController();
    setState({ loading: true, error: '', data: null });

    dashboardService
      .getOverview(ageGroup, controller.signal)
      .then((data) => !ignore && setState({ loading: false, error: '', data }))
      .catch((err) => !ignore && setState({ loading: false, error: err.message, data: null }));

    return () => { ignore = true; controller.abort(); }; // تنظيف عند تغيير الفئة أو مغادرة الصفحة
  }, [ageGroup, group, attempt]);

  // فئة غير معروفة في الرابط → نرجّع لأول فئة
  if (!group) return <Navigate to="/dashboard/3-5" replace />;

  return (
    <div className="dash" data-theme={group.theme}>
      <Sidebar />
      <main className="dash__main">
        <input className="dash__search" type="search" placeholder="Search" aria-label="Search" />

        <section className="dash__hero">
          <div>
            <time className="dash__date">{formatLongDate()}</time>
            <h1 className="dash__title">Welcome to Bright Steps</h1>
            <p>Always stay updated in your student portal</p>
          </div>
          <img src={group.hero} alt="" />
        </section>

        <h2 className="dash__overview">Overview {group.title}</h2>

        {state.error && (
          <p role="alert" className="dash__error">
            {state.error} <button type="button" onClick={() => setAttempt(attempt + 1)}>Retry</button>
          </p>
        )}

        <div className="dash__stats" aria-busy={state.loading}>
          {STATS.map((s) => (
            <article key={s.key} className="dash__stat">
              <img src={s.icon} alt="" />
              {/* "—" أثناء التحميل بدل رقم غلط */}
              <strong>{state.data ? formatCompact(state.data[s.key]) : '—'}</strong>
              <span>{s.label}</span>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
