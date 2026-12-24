import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { stages } from '../data/content.js';
import Reveal from './Reveal.jsx';

const cards = [
  ['⌂', 'Private homes', 'New builds and deep renovations shaped around family life.'],
  ['◫', 'Cultural buildings', 'Pavilions, libraries and galleries that welcome the public in.'],
  ['▦', 'Workplaces', 'Calm, flexible offices people genuinely want to return to.'],
  ['✦', 'Interiors', 'Material-led interiors for homes, hotels and restaurants.'],
];

export default function Services() {
  const [active, setActive] = useState(stages[0].id);
  const reduce = useReducedMotion();
  const stage = stages.find((s) => s.id === active);
  return (
    <section className="section" id="services">
      <Reveal className="section-head">
        <div className="min-w-0">
          <p className="eyebrow">What we do</p>
          <h2>Services &amp; process</h2>
        </div>
        <p className="section-note">Four stages, one continuous conversation — from first sketch to the day you move in.</p>
      </Reveal>
      <Reveal className="tabs">
        <div className="tab-list" role="tablist" aria-label="Process stages">
          {stages.map((s) => (
            <button key={s.id} role="tab" data-tab={s.id}
              aria-selected={active === s.id}
              className={`tab-btn ${active === s.id ? 'is-active' : ''}`}
              onClick={() => setActive(s.id)}>
              {s.tab}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.article key={stage.id} className="tab-panel" data-panel={stage.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 0.8, 0.24, 1] }}>
            <h3>{stage.title}</h3>
            <p>{stage.body}</p>
            <ul>
              {stage.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </motion.article>
        </AnimatePresence>
      </Reveal>
      <div className="service-cards">
        {cards.map(([icon, title, body], i) => (
          <Reveal key={title} delay={i * 0.08} className="service-card">
            <span aria-hidden="true">{icon}</span>
            <h3>{title}</h3>
            <p>{body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
