import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '../../../../lib/blog-security';
import { createCategory, listCategoriesWithCounts } from '../../../../lib/blog-store';

export async function GET(req: NextRequest): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const categories = await listCategoriesWithCounts();
  return NextResponse.json({ categories });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await req.json()) as { name?: unknown; description?: unknown };
    const name = String(body?.name || '').trim();
    if (!name) {
      return NextResponse.json({ error: 'श्रेणी का नाम आवश्यक है।' }, { status: 400 });
    }
    const category = await createCategory(name, body?.description ? String(body.description) : undefined);
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === 'CATEGORY_EXISTS') {
      return NextResponse.json({ error: 'यह श्रेणी पहले से मौजूद है।' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}
