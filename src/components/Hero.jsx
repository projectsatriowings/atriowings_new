import { ArrowRight, Compass, Layers } from 'lucide-react';
import heroBg from '../assets/hero-clean.png';
import { HERO_METRICS } from '../data/landingData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          src={heroBg}
          alt=""
          className="hero__image"
        />
        <div className="hero__veil" />
        <div className="hero__grid-overlay" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <Compass size={14} />
            <span>Architectural &amp; Structural Engineering Studio</span>
          </div>

          <h1 className="hero__title">
            Building things
            <br />
            is our mission.
          </h1>

          <p className="hero__subtitle">
            We design and engineer landmark civic atriums, cantilevered steel structures,
            and high-performance modular buildings—built to endure for generations.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn-primary">
              Schedule a Consultation
              <ArrowRight size={16} />
            </a>
            <a href="#projects" className="btn btn-secondary">
              <Layers size={16} />
              View Featured Works
            </a>
          </div>
        </div>

        <div className="hero__spec-tag" aria-label="Architectural reference coordinates">
          <span className="hero__spec-dot" />
          <span>TRUSS-GRID / 41.5085° N</span>
        </div>
      </div>

      <div className="hero__metrics-bar">
        <div className="container hero__metrics-grid">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="hero__metric">
              <span className="hero__metric-value">{item.value}</span>
              <span className="hero__metric-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
