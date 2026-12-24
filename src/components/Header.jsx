import { useEffect, useState } from 'react';

export function Logo() {
  return (
    <>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="logo-mark">
        <path d="M20 90V45a30 30 0 0 1 60 0v45H66V45a16 16 0 0 0-32 0v45z" />
      </svg>
      <span>Atelier&nbsp;Nour</span>
    </>
  );
}

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    ['#projects', 'Projects'], ['#studio', 'Studio'], ['#services', 'Services'], ['#journal', 'Journal'],
  ];
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} id="top">
      <a className="logo" href="#top" aria-label="Atelier Nour home"><Logo /></a>
      <nav className={`main-nav ${open ? 'is-open' : ''}`} id="mainNav" aria-label="Main navigation">
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Start a project</a>
      </nav>
      <div className="flex items-center gap-3 shrink-0">
        <button className="theme-toggle" onClick={onToggleTheme}
          aria-label="Toggle dark theme" aria-pressed={theme === 'dark'}>
          <span aria-hidden="true">◐</span>
          <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="mainNav" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
