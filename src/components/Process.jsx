import { useState } from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/landingData';

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];

  return (
    <section id="process" className="section process">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">How We Build</div>
            <h2 className="section-heading">
              A single digital thread from
              <br />
              concept to commissioning.
            </h2>
          </div>
          <p className="section-lead">
            Integrated architecture, engineering, and off-site fabrication remove handoff
            friction and compress delivery timelines without compromising craft.
          </p>
        </div>

        <div className="process__layout">
          <div className="process__steps" role="tablist" aria-label="Engineering process phases">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`process-step ${isActive ? 'process-step--active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="process-step__num">{item.step}</span>
                  <div className="process-step__info">
                    <span className="process-step__title">{item.title}</span>
                    <span className="process-step__duration">{item.duration}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="process__panel" role="tabpanel">
            <div className="process__panel-head">
              <span className="process__panel-badge">
                <Clock size={14} />
                {current.duration}
              </span>
              <span className="process__panel-stat">{current.blueprintStat}</span>
            </div>

            <h3 className="process__panel-title">
              {current.step}. {current.title}
            </h3>
            <p className="process__panel-summary">{current.summary}</p>

            <div className="process__deliverables">
              <span className="process__deliverables-label">Phase Deliverables</span>
              <ul>
                {current.deliverables.map((deliv) => (
                  <li key={deliv}>
                    <CheckCircle2 size={16} />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
