import { services } from '../../data/homeContent.js';

// الـ 6 كروت بنرسمهم بـ map على المصفوفة بدل ما نكرر نفس الـ JSX 6 مرات.
export default function ServicesGrid() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section__title">Welcome to Bright Steps for Kids</h2>
        <p className="section__subtitle">Building Brighter Futures, Step by Step</p>
        <div className="services">
          {services.map((s) => (
            <article key={s.title} className="service" style={{ background: `var(--tint-${s.tint})` }}>
              <img src={s.img} alt="" />
              <h3 className="service__label">{s.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
