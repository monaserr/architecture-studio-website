import { motion, useReducedMotion } from 'framer-motion';
import { img, team } from '../data/content.js';
import Reveal from './Reveal.jsx';

const principles = [
  ['01', 'Listen first', 'Briefs are written with you, not for you.'],
  ['02', 'Build less, better', 'Fewer materials, chosen to age gracefully.'],
  ['03', 'Daylight is a material', 'We model sun and shadow before form.'],
];

export default function Studio() {
  const reduce = useReducedMotion();
  return (
    <section className="section studio" id="studio">
      <motion.div
        className="studio-visual"
        initial={reduce ? false : { opacity: 0, clipPath: 'inset(6% 4% 6% 4% round 12px)' }}
        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 8px)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.22, 0.8, 0.24, 1] }}
      >
        <img src={img('studio-team.jpg')} width="1000" height="667" loading="lazy"
          alt="Two members of the studio team collaborating over drawings and a laptop" />
        <span className="studio-badge">Est. 2008 · Cairo — Lisbon</span>
      </motion.div>
      <Reveal className="studio-copy">
        <p className="eyebrow">The studio</p>
        <h2>Small team.<br />Long attention.</h2>
        <p>Atelier Nour is a twenty-two person practice of architects, interior designers and landscape architects. We take on few projects at a time so a partner can walk every site, review every drawing, and know every client by name.</p>
        <p>Our work draws on Mediterranean and North African building traditions — courtyards, screens, thick walls, shaded thresholds — reinterpreted with contemporary craft and low-carbon materials.</p>
        <ul className="principles">
          {principles.map(([n, title, body]) => (
            <li key={n}><strong>{n}</strong><div><h3>{title}</h3><p>{body}</p></div></li>
          ))}
        </ul>
        <div className="flex flex-col gap-4">
          {team.map((person) => (
            <div className="person" key={person.name}>
              <img className="avatar" src={person.img} width="400" height="600" loading="lazy"
                alt={`Portrait of ${person.name}`} />
              <div><strong>{person.name}</strong><small>{person.role}</small></div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
