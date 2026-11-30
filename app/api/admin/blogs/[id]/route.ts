import { NextRequest, NextResponse } from 'next/server';
import { extractYouTubeId, isAdminRequest } from '../../../../../lib/blog-security';
import {
  deleteBlog,
  duplicateBlog,
  getAdminBlogById,
  updateBlog,
  type BlogInputPayload,
} from '../../../../../lib/blog-store';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const post = await getAdminBlogById(id);
  if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id } = await params;
    const body = (await req.json()) as Partial<BlogInputPayload>;
    if (body.videoUrl !== undefined && body.videoUrl.trim() && !extractYouTubeId(body.videoUrl)) {
      return NextResponse.json({ error: 'कृपया मान्य YouTube URL दर्ज करें।' }, { status: 400 });
    }
    const post = await updateBlog(id, body);
    if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ post });
  } catch {
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const copy = await duplicateBlog(id);
  if (!copy) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ post: copy }, { status: 201 });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const ok = await deleteBlog(id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ deleted: true });
}
