'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong');
      setStatus('sent');
      form.reset();
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  const input = 'w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-leaf-600';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={input} />
        <input name="company" placeholder="Company (optional)" className={input} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="email" type="email" required placeholder="Email" className={input} />
        <input name="phone" placeholder="Phone" className={input} />
      </div>
      <textarea name="message" required rows={5} placeholder="Products, quantities and delivery location" className={input} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      <button disabled={status === 'sending'} className="rounded-lg bg-leaf-700 px-6 py-3 font-semibold text-white hover:bg-leaf-900 disabled:opacity-60">
        {status === 'sending' ? 'Sending...' : 'Send enquiry'}
      </button>
      {status === 'sent' && <p className="text-leaf-700">Thank you! We will get back to you shortly.</p>}
      {status === 'error' && <p className="text-red-600">{error}</p>}
    </form>
  );
}
