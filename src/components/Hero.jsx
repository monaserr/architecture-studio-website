import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useInView } from 'framer-motion';
import { img } from '../data/content.js';

function Counter({ target }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? target : 0);
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    const check = () => {
      if (ref.current && ref.current.getBoundingClientRect().top < window.innerHeight) setPassed(true);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);
  useEffect(() => {
    if (!inView && !passed) return;
    if (reduce) { setValue(target); return; }
    const start = performance.now(), duration = 1500;
    let raf;
    const frame = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, passed, target, reduce]);
  return <strong ref={ref}>{value}</strong>;
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.95, delay, ease: [0.22, 0.8, 0.24, 1] },
});

export default function Hero() {
  const reduce = useReducedMotion();
  const visualRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-22, 22]);
  const stats = [[18, 'Years of practice'], [74, 'Built projects'], [12, 'Design awards'], [4, 'Countries']];
  return (
    <section className="hero">
      <div className="max-w-4xl min-w-0">
        <motion.p className="eyebrow" {...rise(0.05)}>Architecture · Interiors · Landscape</motion.p>
        <motion.h1 {...rise(0.18)}>Quiet spaces,<br /><em>shaped by light.</em></motion.h1>
        <motion.p className="hero-sub" {...rise(0.34)}>
          We design homes, workplaces and cultural buildings where proportion, material and
          daylight do the talking — nothing more, nothing less.
        </motion.p>
        <motion.div className="flex flex-wrap gap-4" {...rise(0.5)}>
          <a className="btn btn-dark" href="#projects">View selected work</a>
          <a className="btn btn-ghost" href="#studio">Meet the studio →</a>
        </motion.div>
      </div>
      <motion.figure
        ref={visualRef}
        className="hero-visual"
        initial={reduce ? false : { opacity: 0, clipPath: 'inset(6% 4% 6% 4% round 12px)' }}
        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 6px)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.22, 0.8, 0.24, 1] }}
      >
        <div className="hero-photo">
          <motion.img
            src={img('hero.jpg')}
            alt="White modern courtyard house with a pool, palm tree and shaded terrace in bright sunlight"
            width="1600" height="1067" fetchPriority="high"
            style={{ y, scale: 1.14 }}
          />
        </div>
        <figcaption><span>Courtyard House — New Cairo</span><span>01 / 06</span></figcaption>
      </motion.figure>
      <div className="hero-meta">
        {stats.map(([n, label]) => (
          <div key={label}><Counter target={n} /><span>{label}</span></div>
        ))}
      </div>
    </section>
  );
}
