import { NextRequest, NextResponse } from 'next/server';
import { listCategoriesWithCounts, listPublicBlogs } from '../../../lib/blog-store';

export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    const sp = req.nextUrl.searchParams;
    const category = sp.get('category') || 'all';
    const q = sp.get('q') || '';
    const page = Number(sp.get('page') || 1);
    const limit = Number(sp.get('limit') || 6);

    const [result, categories] = await Promise.all([
      listPublicBlogs({ category, q, page, limit }),
      listCategoriesWithCounts(),
    ]);

    return NextResponse.json({
      ...result,
      categories,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to load blogs' }, { status: 500 });
  }
}
