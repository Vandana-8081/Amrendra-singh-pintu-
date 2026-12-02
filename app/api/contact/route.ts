import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { EMAIL } from '../../../lib/site';

export const runtime = 'nodejs';

interface ContactPayload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  panchayat?: unknown;
  enquiryType?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const recentRequests = new Map<string, number[]>();

function field(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function safeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    // Quietly accept filled honeypots so basic bots do not learn the form was blocked.
    if (field(body.website, 200)) return NextResponse.json({ success: true });

    const name = field(body.name, 100);
    const phone = field(body.phone, 24);
    const email = field(body.email, 160);
    const panchayat = field(body.panchayat, 120);
    const enquiryType = field(body.enquiryType, 60);
    const subject = safeHeader(field(body.subject, 160));
    const message = field(body.message, 4000);
    if (!name || !phone || !subject || message.length < 10) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    const clientIp = forwardedFor || request.headers.get('x-real-ip') || 'unknown';
    const now = Date.now();
    const recent = (recentRequests.get(clientIp) || []).filter((time) => now - time < 10 * 60 * 1000);
    if (recent.length >= 5) {
      return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 });
    }
    recent.push(now);
    recentRequests.set(clientIp, recent);

    const user = process.env.GMAIL_USER?.trim();
    const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
    if (!user || !appPassword) {
      return NextResponse.json({ error: 'Email is not configured yet.' }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user, pass: appPassword },
    });
    await transporter.sendMail({
      from: { name: 'Website Contact Form', address: user },
      to: process.env.CONTACT_EMAIL?.trim() || EMAIL,
      replyTo: email || undefined,
      subject: `[Website enquiry] ${subject}`,
      text: [
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : '',
        panchayat ? `Village / Panchayat: ${panchayat}` : '',
        `Enquiry type: ${enquiryType || 'General enquiry'}`,
        `Subject: ${subject}`,
        '',
        'Message:',
        message,
      ].filter(Boolean).join('\n'),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact email delivery failed:', error instanceof Error ? error.message : 'unknown error');
    return NextResponse.json({ error: 'Could not send your message. Please try again later.' }, { status: 502 });
  }
}
