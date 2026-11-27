import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// قسم الترحيب: صورة على الشمال وكارت أبيض على اليمين زي التصميم الجديد.
export default function Hero() {
  return (
    <section id="about" className="hero">
      <div className="container hero__grid">
        <img className="hero__art" src="/images/hero-girl.png" alt="Child playing with number blocks" />
        <div className="hero__card">
          <img className="hero__kids" src="/images/hero-kids.png" alt="" aria-hidden="true" />
          <h1 className="hero__title">Welcome to Bright Steps</h1>
          <p className="hero__text">
            An interactive educational platform helping children aged 3 to 12 learn, practice speech,
            and develop communication skills through fun and engaging content.
          </p>
          {/* الزر على قد نصه: .btn عرضه fit-content والكارت align-items: flex-start */}
          <Link to="/register" className="btn btn--primary">
            Get Started <ArrowRight size={22} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
