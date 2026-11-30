import { NextRequest, NextResponse } from 'next/server';
import {
  AUTH_COOKIE,
  createAdminSessionToken,
  getAdminPassword,
  isAdminRequest,
} from '../../../../lib/blog-security';

export async function GET(req: NextRequest): Promise<NextResponse> {
  return NextResponse.json({ authenticated: isAdminRequest(req) });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = (await req.json()) as { password?: unknown };
    const password = String(body?.password || '');
    if (!password || password !== getAdminPassword()) {
      return NextResponse.json({ error: 'अमान्य पासवर्ड। कृपया पुनः प्रयास करें।' }, { status: 401 });
    }
    const token = createAdminSessionToken();
    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(AUTH_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(): Promise<NextResponse> {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(AUTH_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  return res;
}
