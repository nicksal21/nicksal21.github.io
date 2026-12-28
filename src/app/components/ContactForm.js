'use client';

import { useState } from 'react';

export default function ContactForm({ email }) {
  const [status, setStatus] = useState('idle');
  const sending = status === 'sending';

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...fields, _subject: 'Portfolio contact form', _captcha: 'false' }),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" name="name" type="text" autoComplete="name" required disabled={sending} />

      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" autoComplete="email" required disabled={sending} />

      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows={6} required disabled={sending} />

      <button type="submit" className="button button-primary" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </button>

      <p className="form-status" role="status">
        {status === 'sent' && 'Message sent. I’ll reply to the email address you gave.'}
        {status === 'failed' && (
          <>Your message wasn’t sent. Try again, or write to <a href={`mailto:${email}`}>{email}</a>.</>
        )}
      </p>
    </form>
  );
}
