import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function POST(req) {
  try {
    const b = await req.json();
    if (b.website) return NextResponse.json({ ok: true });

    const required = ['name', 'company', 'email', 'phone', 'products', 'location'];
    if (required.some((k) => !String(b[k] || '').trim()) || !/^\S+@\S+\.\S+$/.test(b.email)) {
      return NextResponse.json({ error: 'Please complete all required fields with a valid email.' }, { status: 400 });
    }
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
      return NextResponse.json({ error: 'Enquiry service is not configured yet. Please email us directly.' }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const row = (k, v) => `<p><b>${k}:</b> ${esc(v || '-')}</p>`;
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || 'Samman Enterprises <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL],
      replyTo: b.email,
      subject: `New enquiry: ${b.company} (${b.name})`,
      html: `<h2>New website enquiry</h2>${row('Name', b.name)}${row('Company', b.company)}${row('Email', b.email)}${row('Phone', b.phone)}${row('Products required', b.products)}${row('Approx. quantity', b.quantity)}${row('Delivery location', b.location)}<p><b>Additional requirements:</b><br/>${esc(b.message || '-').replace(/\n/g, '<br/>')}</p>`,
    });

    if (error) return NextResponse.json({ error: 'Could not send your enquiry. Please email us directly.' }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
