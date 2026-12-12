'use client';
import { useState } from 'react';

const field = 'w-full rounded-md border border-charcoal/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-charcoal/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30';
const label = 'mb-1.5 block text-sm font-medium text-charcoal';

export default function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [msg, setMsg] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setMsg('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Your enquiry could not be sent. Please email us directly.');
      setStatus('sent');
      form.reset();
    } catch (err) {
      setMsg(err.message);
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className={label} htmlFor="name">Full Name *</label><input id="name" name="name" required autoComplete="name" className={field} /></div>
        <div><label className={label} htmlFor="company">Company Name *</label><input id="company" name="company" required autoComplete="organization" className={field} /></div>
        <div><label className={label} htmlFor="email">Business Email *</label><input id="email" name="email" type="email" required autoComplete="email" className={field} /></div>
        <div><label className={label} htmlFor="phone">Phone Number *</label><input id="phone" name="phone" type="tel" required pattern="[0-9+\-\s()]{7,18}" title="Enter a valid phone number" autoComplete="tel" className={field} /></div>
        <div><label className={label} htmlFor="products">Products Required *</label><input id="products" name="products" required placeholder="e.g. Tomato, Carrot" className={field} /></div>
        <div><label className={label} htmlFor="quantity">Approximate Quantity</label><input id="quantity" name="quantity" placeholder="e.g. 2 tonnes per week" className={field} /></div>
      </div>
      <div><label className={label} htmlFor="location">Delivery Location *</label><input id="location" name="location" required className={field} /></div>
      <div><label className={label} htmlFor="message">Additional Requirements</label><textarea id="message" name="message" rows={4} className={field} /></div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button disabled={status === 'sending'} className="w-full rounded-md bg-primary px-8 py-3.5 font-semibold text-white transition-colors hover:bg-forest disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? 'Submitting...' : 'Submit Enquiry'}
      </button>
      {status === 'sent' && <p role="status" className="rounded-md bg-sage px-4 py-3 text-primary">Your enquiry has been sent. Our team will get in touch.</p>}
      {status === 'error' && <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-red-700">{msg}</p>}
    </form>
  );
}
