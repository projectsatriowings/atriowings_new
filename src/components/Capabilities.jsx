import { Check } from 'lucide-react';
import { CAPABILITIES } from '../data/landingData';

export default function Capabilities() {
  return (
    <section id="mission" className="section capabilities">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Our Mission &amp; Craft</div>
            <h2 className="section-heading">
              Precision from first sketch
              <br />
              to final steel beam.
            </h2>
          </div>
          <p className="section-lead">
            Every structure we deliver unites bold geometric expression with disciplined
            structural engineering—turning complex sites into luminous, lasting spaces.
          </p>
        </div>

        <div className="capabilities__grid">
          {CAPABILITIES.map((cap) => (
            <article key={cap.code} className="capability-card">
              <div className="capability-card__top">
                <span className="capability-card__code">{cap.code} /</span>
                <div className="capability-card__tile" aria-hidden="true" />
              </div>
              <h3 className="capability-card__title">{cap.title}</h3>
              <p className="capability-card__desc">{cap.description}</p>
              <ul className="capability-card__list">
                {cap.highlights.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
