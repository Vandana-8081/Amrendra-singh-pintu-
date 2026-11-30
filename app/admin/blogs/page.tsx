import { Suspense } from 'react';
import BlogTable from '../../../components/admin/BlogTable';

export const dynamic = 'force-dynamic';

export default function AdminBlogsPage() {
  return (
    <Suspense fallback={<div className="adm-loading">लोड हो रहा है...</div>}>
      <BlogTable />
    </Suspense>
  );
}
