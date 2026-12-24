import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Studio from './components/Studio.jsx';
import Services from './components/Services.jsx';
import Journal from './components/Journal.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Reveal from './components/Reveal.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier-nour-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch { /* private mode */ }
    return 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('atelier-nour-theme', theme); } catch { /* ignore */ }
  }, [theme]);

  return (
    <>
      <Header theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <Reveal as="section" className="section manifesto">
          <p className="eyebrow">Our belief</p>
          <h2>A room should feel calm before it looks impressive.</h2>
          <p className="lead">We begin every commission by listening — to the site, the climate, and the way you actually live. Then we remove, refine and repeat until only the essential remains: honest materials, generous daylight, and proportions that put people at ease.</p>
        </Reveal>
        <Projects />
        <Studio />
        <Services />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
