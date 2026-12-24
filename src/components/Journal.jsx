import { journal } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Journal() {
  return (
    <section className="section" id="journal">
      <Reveal className="section-head">
        <div className="min-w-0">
          <p className="eyebrow">Notes from the studio</p>
          <h2>Journal</h2>
        </div>
        <a className="text-link" href="#journal">All articles →</a>
      </Reveal>
      <div className="journal-grid">
        {journal.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.1} as="article" className="journal-card">
            <div className="journal-art">
              <img src={post.img} alt={post.alt} width="1000" height="600" loading="lazy" />
            </div>
            <p className="journal-meta">{post.meta}</p>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <a href="#journal" className="text-link">Read article →</a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
