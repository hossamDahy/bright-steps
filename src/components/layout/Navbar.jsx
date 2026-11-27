import { Link } from 'react-router-dom';
import './layout.css';

// Link بدل <a>: بينقل بين الصفحات بدون ما المتصفح يعمل ريفريش كامل (أسرع وبيحافظ على حالة التطبيق).
export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand">
          <img className="navbar__logo" src="/images/logo.png" alt="Bright Steps logo" />
        </a>
        <nav className="navbar__actions" aria-label="Authentication">
          <Link to="/login" className="btn btn--outline">Sign In</Link>
          <Link to="/register" className="btn btn--primary">Sign up</Link>
        </nav>
      </div>
    </header>
  );
}
