import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '../../../../../lib/blog-security';
import { deleteCategory, updateCategory } from '../../../../../lib/blog-store';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id } = await params;
    const body = (await req.json()) as { name?: unknown; description?: unknown };
    const name = String(body?.name || '').trim();
    if (!name) {
      return NextResponse.json({ error: 'श्रेणी का नाम आवश्यक है।' }, { status: 400 });
    }
    const category = await updateCategory(id, name, body?.description !== undefined ? String(body.description) : undefined);
    if (!category) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ category });
  } catch (err) {
    if (err instanceof Error && err.message === 'CATEGORY_EXISTS') {
      return NextResponse.json({ error: 'यह श्रेणी पहले से मौजूद है।' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const result = await deleteCategory(id);
  if (!result.deleted) {
    if (result.reason === 'IN_USE') {
      return NextResponse.json(
        {
          error: `इस श्रेणी से ${result.count} ब्लॉग जुड़े हुए हैं। पहले उन्हें किसी अन्य श्रेणी में बदलें।`,
        },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json({ deleted: true });
}
