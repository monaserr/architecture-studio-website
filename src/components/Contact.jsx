import { useState } from 'react';
import Reveal from './Reveal.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: 'Private home', message: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim(), email = form.email.trim(), message = form.message.trim();
    setSuccess('');
    let problem = '';
    if (name.length < 2) problem = 'Please add your name so we know who we are writing to.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problem = 'Please enter a valid email address.';
    else if (message.length < 12) problem = 'Tell us a little more about the project (at least a sentence).';
    if (problem) { setError(problem); return; }
    setError('');
    setSuccess(`Thank you, ${name.split(' ')[0]} — your ${form.type.toLowerCase()} enquiry has been noted. We will reply to ${email} within three working days.`);
    setForm({ name: '', email: '', type: 'Private home', message: '' });
  };

  return (
    <section className="section contact" id="contact">
      <Reveal className="contact-copy">
        <p className="eyebrow">New commissions</p>
        <h2>Tell us about<br />your site, your<br /><em>next chapter.</em></h2>
        <p>We are currently accepting two residential commissions and one cultural project for 2027. Share a few details and we will reply within three working days.</p>
        <ul className="contact-list">
          <li><span>Studio</span>14 Garden Lane, Zamalek, Cairo</li>
          <li><span>Email</span><a href="mailto:hello@ateliernour.example">hello@ateliernour.example</a></li>
          <li><span>Phone</span><a href="tel:+20200000000">+20 2 0000 0000</a></li>
        </ul>
      </Reveal>
      <Reveal>
        <form className="contact-form" id="contactForm" noValidate onSubmit={submit}>
          <label>Your name
            <input type="text" name="name" autoComplete="name" placeholder="e.g. Rana Khalil"
              value={form.name} onChange={set('name')} required />
          </label>
          <label>Email
            <input type="email" name="email" autoComplete="email" placeholder="you@example.com"
              value={form.email} onChange={set('email')} required />
          </label>
          <label>Project type
            <select name="type" value={form.type} onChange={set('type')}>
              {['Private home', 'Renovation', 'Cultural building', 'Workplace', 'Interior only', 'Something else']
                .map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label>About the project
            <textarea name="message" rows="4" placeholder="Location, size, timeline, hopes…"
              value={form.message} onChange={set('message')} required />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-dark w-full justify-center" type="submit">Send enquiry</button>
          {success && <p className="form-success" role="status">{success}</p>}
        </form>
      </Reveal>
    </section>
  );
}
