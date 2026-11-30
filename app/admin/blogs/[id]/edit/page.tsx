import { notFound } from 'next/navigation';
import { getAdminBlogById } from '../../../../../lib/blog-store';
import BlogForm from '../../../../../components/admin/BlogForm';

export const dynamic = 'force-dynamic';

export default async function AdminEditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getAdminBlogById(id);
  if (!post) {
    notFound();
  }
  return <BlogForm initialPost={post} />;
}
