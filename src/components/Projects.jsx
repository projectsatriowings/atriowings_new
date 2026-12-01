import { useState } from 'react';
import { MapPin, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../data/landingData';

const CATEGORIES = ['All', 'Civic & Cultural', 'Commercial', 'Infrastructure'];

function ProjectBlueprint({ id, accent }) {
  return (
    <svg
      className="project-card__svg"
      viewBox="0 0 360 190"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`grid-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke="#dfe6ee" strokeWidth="0.75" />
        </pattern>
      </defs>
      <rect width="360" height="190" fill="#f7f9fc" />
      <rect width="360" height="190" fill={`url(#grid-${id})`} />
      {id === 'solstice-atrium' && (
        <g>
          <polygon points="35,165 185,68 185,165" fill={accent} fillOpacity="0.14" stroke="#212633" strokeWidth="1.5" />
          <polygon points="185,48 255,32 325,118 275,148 185,125" fill="#ffffff" stroke="#212633" strokeWidth="1.5" />
          <polygon points="255,32 325,118 282,115" fill={accent} fillOpacity="0.22" stroke="#212633" strokeWidth="1.2" />
          <line x1="85" y1="165" x2="185" y2="95" stroke={accent} strokeWidth="1" />
          <line x1="135" y1="165" x2="185" y2="128" stroke={accent} strokeWidth="1" />
          <line x1="185" y1="125" x2="325" y2="165" stroke="#212633" strokeWidth="1.4" />
        </g>
      )}
      {id === 'nordic-transit' && (
        <g>
          <path d="M25,155 L75,75 L285,75 L335,155 Z" fill="#ffffff" stroke="#212633" strokeWidth="1.5" />
          <path d="M75,75 L180,45 L285,75" fill={accent} fillOpacity="0.16" stroke="#212633" strokeWidth="1.5" />
          <line x1="115" y1="75" x2="95" y2="155" stroke={accent} strokeWidth="1.2" />
          <line x1="180" y1="45" x2="180" y2="155" stroke={accent} strokeWidth="1.2" />
          <line x1="245" y1="75" x2="265" y2="155" stroke={accent} strokeWidth="1.2" />
        </g>
      )}
      {id === 'kestrel-hq' && (
        <g>
          <rect x="48" y="62" width="120" height="98" fill="#ffffff" stroke="#212633" strokeWidth="1.5" />
          <rect x="192" y="42" width="120" height="118" fill={accent} fillOpacity="0.14" stroke="#212633" strokeWidth="1.5" />
          <polygon points="168,85 192,65 192,160 168,160" fill={accent} fillOpacity="0.28" stroke="#212633" strokeWidth="1.2" />
          <line x1="48" y1="95" x2="168" y2="95" stroke={accent} strokeWidth="1" />
          <line x1="48" y1="128" x2="168" y2="128" stroke={accent} strokeWidth="1" />
          <line x1="192" y1="82" x2="312" y2="82" stroke={accent} strokeWidth="1" />
          <line x1="192" y1="122" x2="312" y2="122" stroke={accent} strokeWidth="1" />
        </g>
      )}
      {id === 'meridian-tower' && (
        <g>
          <polygon points="65,160 120,44 215,36 285,92 260,160" fill="#ffffff" stroke="#212633" strokeWidth="1.5" />
          <polygon points="120,44 215,36 190,160 110,160" fill={accent} fillOpacity="0.18" stroke="#212633" strokeWidth="1.2" />
          <line x1="120" y1="44" x2="260" y2="160" stroke={accent} strokeWidth="1" />
          <line x1="215" y1="36" x2="110" y2="160" stroke={accent} strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header projects__header">
          <div>
            <div className="section-eyebrow">Featured Works</div>
            <h2 className="section-heading">Structures shaped by purpose.</h2>
          </div>

          <div className="projects__filters" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'filter-pill--active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__visual">
                <ProjectBlueprint id={project.id} accent={project.accent} />
                <span className="project-card__tag">{project.category}</span>
                <button
                  type="button"
                  className="project-card__expand"
                  aria-label={`Inspect ${project.title} specifications`}
                  onClick={() => setSelectedProject(project)}
                >
                  <Maximize2 size={15} />
                </button>
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span>
                    <MapPin size={13} />
                    {project.location}
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>

                <div className="project-card__specs">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="project-card__spec">
                      <span className="project-card__spec-val">{m.value}</span>
                      <span className="project-card__spec-lbl">{m.label}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="project-card__link"
                  onClick={() => setSelectedProject(project)}
                >
                  <span>Structural Dossier</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close project dossier"
              onClick={() => setSelectedProject(null)}
            >
              <X size={20} />
            </button>
            <div className="modal-visual">
              <ProjectBlueprint id={selectedProject.id} accent={selectedProject.accent} />
            </div>
            <div className="modal-body">
              <div className="section-eyebrow">{selectedProject.category}</div>
              <h3 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h3>
              <p className="modal-summary">{selectedProject.summary}</p>
              <dl className="modal-facts">
                <div>
                  <dt>Location</dt>
                  <dd>{selectedProject.location}</dd>
                </div>
                <div>
                  <dt>Gross Area</dt>
                  <dd>{selectedProject.area}</dd>
                </div>
                <div>
                  <dt>Structural System</dt>
                  <dd>{selectedProject.system}</dd>
                </div>
                <div>
                  <dt>Completion</dt>
                  <dd>{selectedProject.year}</dd>
                </div>
              </dl>
              <div className="modal-footer">
                <a
                  href="#contact"
                  className="btn btn-primary"
                  onClick={() => setSelectedProject(null)}
                >
                  Request Similar Scope
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
