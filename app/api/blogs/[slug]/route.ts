import { NextRequest, NextResponse } from 'next/server';
import { getPublicBlogBySlug } from '../../../../lib/blog-store';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
): Promise<NextResponse> {
  try {
    const { slug } = await params;
    const data = await getPublicBlogBySlug(slug);
    if (!data) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to load blog' }, { status: 500 });
  }
}
