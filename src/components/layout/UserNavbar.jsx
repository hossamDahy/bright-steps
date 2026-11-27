import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { authService } from '../../api/authService.js';

// باقي الصفحات لسه مفيش تصميم ليها، فهي أزرار شكلية (TODO: نحولها NavLink لما نبنيها).
const PENDING_LINKS = ['Tips', 'FAQ', 'About Us', 'Favorites', 'Useful Articles', 'Contact Us'];

export default function UserNavbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false); // قائمة "More"

  const handleLogout = () => {
    authService.logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="unav">
      <img className="unav__logo" src="/images/logo.png" alt="Bright Steps" />
      <nav className="unav__links" aria-label="Main">
        <NavLink to="/home" className="unav__link">Home</NavLink>
        {PENDING_LINKS.map((l) => <button key={l} type="button" className="unav__link">{l}</button>)}
        <div className="unav__more">
          <button type="button" className="unav__link" aria-expanded={open} onClick={() => setOpen(!open)}>
            More <ChevronDown size={18} aria-hidden="true" />
          </button>
          {/* تسجيل الخروج جوه "More" لأن التصميم مفيهوش مكان ليه */}
          {open && <button type="button" className="unav__menu" onClick={handleLogout}>Logout</button>}
        </div>
      </nav>
      <label className="unav__search">
        <Search size={20} aria-hidden="true" />
        <input type="search" placeholder="Search" aria-label="Search" />
      </label>
    </header>
  );
}
