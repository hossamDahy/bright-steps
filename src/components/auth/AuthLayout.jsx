import { Link } from 'react-router-dom';
import './auth.css';

// هيكل مشترك لكل صفحات الدخول: لوجو فوق، وصورة على الشمال، والمحتوى (الفورم) على اليمين.
// اتعمل مرة واحدة علشان نمنع تكرار نفس الـ HTML في 4 صفحات.
export default function AuthLayout({ title, subtitle, image, pill = false, titleOnPanel = false, children }) {
  const heading = (
    <div className="auth__heading">
      <h1 className={`auth__title ${pill ? 'auth__title--pill' : ''}`}>{title}</h1>
      {subtitle && <p className="auth__subtitle">{subtitle}</p>}
    </div>
  );

  return (
    <div className="auth">
      <header className="container auth__header">
        <Link to="/"><img className="auth__logo" src="/images/logo.png" alt="Bright Steps - Home" /></Link>
      </header>
      <main className={`container auth__main ${titleOnPanel ? '' : 'auth__main--top-title'}`}>
        {!titleOnPanel && heading}
        <img className="auth__art" src={image} alt="" />
        <div className="auth__panel">
          {titleOnPanel && heading}
          {children}
        </div>
      </main>
    </div>
  );
}
