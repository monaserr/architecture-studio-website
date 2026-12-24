import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { projects, filters } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [current, setCurrent] = useState(null); // index into projects, or null
  const reduce = useReducedMotion();
  const lastFocus = useRef(null);
  const closeRef = useRef(null);
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const open = (project, el) => { lastFocus.current = el; setCurrent(projects.indexOf(project)); };
  const close = useCallback(() => {
    setCurrent(null);
    if (lastFocus.current) lastFocus.current.focus();
  }, []);
  const step = useCallback((dir) => {
    setCurrent((c) => (c === null ? c : (c + dir + projects.length) % projects.length));
  }, []);

  useEffect(() => {
    if (current === null) return;
    document.body.classList.add('modal-open');
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); };
  }, [current !== null, close, step]); // eslint-disable-line react-hooks/exhaustive-deps

  const p = current === null ? null : projects[current];
  return (
    <section className="section" id="projects">
      <Reveal className="section-head">
        <div className="min-w-0">
          <p className="eyebrow">Selected work · 2019 — 2026</p>
          <h2>Projects</h2>
        </div>
        <div className="filters" role="group" aria-label="Filter projects by category">
          {filters.map((f) => (
            <button key={f.id} data-filter={f.id}
              className={`filter-btn ${filter === f.id ? 'is-active' : ''}`}
              aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      </Reveal>
      <p className="filter-status" aria-live="polite">
        Showing {visible.length} project{visible.length === 1 ? '' : 's'}
      </p>
      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <motion.button
              layout key={project.title} type="button" className="project-card"
              aria-haspopup="dialog"
              initial={reduce ? false : { opacity: 0, y: 22, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 0.8, 0.24, 1] }}
              onClick={(e) => open(project, e.currentTarget)}
            >
              <span className="project-art">
                <img src={project.img} alt={project.alt} width="1200" height="800" loading="lazy" />
              </span>
              <span className="project-body">
                <span className="project-meta"><span>{project.label}</span><span>{project.year}</span></span>
                <h3>{project.title}</h3>
                <p>{project.location} — {project.desc.split('.')[0]}.</p>
                <span className="project-open">View project →</span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {p && (
          <motion.div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && close()}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <motion.div className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.25, 1] }}>
              <button className="modal-close" ref={closeRef} aria-label="Close project details" onClick={close}>×</button>
              <div className="modal-art">
                <img src={p.img} alt={p.alt} width="1200" height="800" />
              </div>
              <div className="modal-body">
                <p className="eyebrow">{p.label} · {current + 1} of {projects.length}</p>
                <h3 id="modalTitle">{p.title}</h3>
                <p>{p.desc}</p>
                <dl className="modal-facts">
                  <div><dt>Location</dt><dd>{p.location}</dd></div>
                  <div><dt>Year</dt><dd>{p.year}</dd></div>
                  <div><dt>Area</dt><dd>{p.area}</dd></div>
                  <div><dt>Status</dt><dd>{p.status}</dd></div>
                </dl>
                <div className="modal-nav">
                  <button className="btn btn-ghost" onClick={() => step(-1)}>← Previous</button>
                  <button className="btn btn-ghost" onClick={() => step(1)}>Next →</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
