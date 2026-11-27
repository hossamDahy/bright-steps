import { stats } from '../../data/homeContent.js';

export default function Stats() {
  return (
    <section id="why" className="section">
      <div className="container stats">
        {stats.map((s) => (
          <article key={s.label} className="stat">
            <div className="stat__img" style={{ background: `var(--tint-${s.tint})` }}>
              <img src={s.img} alt="" />
            </div>
            <strong className="stat__value">{s.value}</strong>
            <span className="stat__label">{s.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
