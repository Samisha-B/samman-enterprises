import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function POST(req) {
  try {
    const { name, company, email, phone, message, website } = await req.json();

    if (website) return NextResponse.json({ ok: true });
    if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: 'Please fill name, a valid email and message.' }, { status: 400 });
    }
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: 'Email service not configured.' }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || 'Samman Enterprises <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL || 'enterprisessamman@gmail.com'],
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ' (' + company + ')' : ''}`,
      html: `<h2>New website enquiry</h2>
<p><b>Name:</b> ${esc(name)}</p>
<p><b>Company:</b> ${esc(company)}</p>
<p><b>Email:</b> ${esc(email)}</p>
<p><b>Phone:</b> ${esc(phone)}</p>
<p><b>Message:</b><br/>${esc(message).replace(/\n/g, '<br/>')}</p>`,
    });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
