import './layout.css';
import { footerLinks } from '../../data/homeContent.js';

export default function Footer() {
  // السنة بتتحسب تلقائياً بدل ما تتكتب ثابتة (2026) فمش هنحتاج نعدّلها كل سنة.
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">© {year} Bright Steps. All rights reserved.</p>
        <ul className="footer__links">
          {footerLinks.map((l) => (
            <li key={l.label}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
