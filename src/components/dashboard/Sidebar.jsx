import { NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, FileText, Layers, TrendingUp, LogOut } from 'lucide-react';
import { AGE_GROUPS } from '../../data/dashboardContent.js';
import { authService } from '../../api/authService.js';

// أدوات الأدمن: لسه مفيش تصميم لصفحاتها، فهي أزرار شكلية (TODO: نربطها لما نبني صفحاتها).
const TOOLS = [
  { label: 'Download Teaching Materials', Icon: FileText },
  { label: 'Courses & Paths', Icon: Layers },
  { label: 'Reports & Follow-up', Icon: TrendingUp },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    authService.logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <aside className="dash-side">
      <img className="dash-side__logo" src="/images/logo.png" alt="Bright Steps" />

      <div className="dash-side__panel">
        <p className="dash-side__group">Dashboard</p>
        <nav aria-label="Age groups">
          <ul>
            {AGE_GROUPS.map((g) => (
              <li key={g.key}>
                {/* NavLink بيضيف class النشط وaria-current تلقائياً حسب الرابط الحالي */}
                <NavLink to={`/dashboard/${g.key}`} className="dash-side__sub">
                  <ChevronDown size={16} aria-hidden="true" /> {g.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {TOOLS.map(({ label, Icon }) => (
        <button key={label} type="button" className="dash-side__tool">
          <Icon size={26} aria-hidden="true" /> {label}
        </button>
      ))}
      <button type="button" className="dash-side__tool" onClick={handleLogout}>
        <LogOut size={26} aria-hidden="true" /> Logout
      </button>
    </aside>
  );
}
