import { Logo } from './Header.jsx';

export default function Footer() {
  const toTop = () => window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="logo" href="#top"><Logo /></a>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 font-medium">
          <a href="#projects">Projects</a><a href="#studio">Studio</a><a href="#services">Services</a>
          <a href="#journal">Journal</a><a href="#contact">Contact</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Atelier Nour. A fictional studio created for design practice.</p>
        <p className="powered-by">
          Powered by{' '}
          <a href="https://www.linkedin.com/in/mohamed-nasser-9588a533b" target="_blank" rel="noopener noreferrer">MNX</a>
        </p>
        <button className="to-top" onClick={toTop}>Back to top ↑</button>
      </div>
    </footer>
  );
}
