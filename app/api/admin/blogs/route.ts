import { NextRequest, NextResponse } from 'next/server';
import { extractYouTubeId, isAdminRequest } from '../../../../lib/blog-security';
import { createBlog, listAdminBlogs, listCategoriesWithCounts, type BlogInputPayload } from '../../../../lib/blog-store';

export async function GET(req: NextRequest): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const sp = req.nextUrl.searchParams;
    const [posts, categories] = await Promise.all([
      listAdminBlogs({
        q: sp.get('q') || '',
        category: sp.get('category') || 'all',
        status: sp.get('status') || 'all',
        date: sp.get('date') || '',
      }),
      listCategoriesWithCounts(),
    ]);
    return NextResponse.json({ posts, categories });
  } catch {
    return NextResponse.json({ error: 'Failed to load admin blogs' }, { status: 500 });
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Partial<BlogInputPayload>;
    if (!body?.title || !String(body.title).trim()) {
      return NextResponse.json({ error: 'शीर्षक (Title) आवश्यक है।' }, { status: 400 });
    }
    if (!body?.category || !String(body.category).trim()) {
      return NextResponse.json({ error: 'श्रेणी (Category) आवश्यक है।' }, { status: 400 });
    }
    if (body.videoUrl && body.videoUrl.trim() && !extractYouTubeId(body.videoUrl)) {
      return NextResponse.json({ error: 'कृपया मान्य YouTube URL दर्ज करें।' }, { status: 400 });
    }
    const post = await createBlog(body as BlogInputPayload);
    return NextResponse.json({ post }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create blog' }, { status: 500 });
  }
}
