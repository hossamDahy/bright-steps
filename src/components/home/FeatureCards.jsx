import { features } from '../../data/homeContent.js';

// 4 كروت طويلة: صورة فوق، وتحتها نص بمنحنى أبيض (المنحنى بالـ CSS بـ border-radius).
export default function FeatureCards() {
  return (
    <section id="mission" className="section">
      <div className="container features">
        {features.map((f) => (
          <article key={f.title} className="feature">
            <div className="feature__top" style={{ background: `var(--tint-${f.tint})` }}>
              <img src={f.img} alt="" />
            </div>
            <div className="feature__body">
              <h3 className="feature__title">{f.title}</h3>
              <p className="feature__text">{f.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
