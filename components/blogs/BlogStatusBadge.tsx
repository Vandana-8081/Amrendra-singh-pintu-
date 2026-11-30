import type { BlogStatus } from '../../lib/blog-types';

const LABELS: Record<BlogStatus, { hi: string; en: string; cls: string }> = {
  published: { hi: 'प्रकाशित', en: 'Published', cls: 'is-published' },
  scheduled: { hi: 'निर्धारित', en: 'Scheduled', cls: 'is-scheduled' },
  draft: { hi: 'ड्राफ़्ट', en: 'Draft', cls: 'is-draft' },
};

export default function BlogStatusBadge({ status, lang = 'hi' }: { status: BlogStatus; lang?: 'hi' | 'en' }) {
  const meta = LABELS[status] || LABELS.draft;
  return <span className={`blog-status-badge ${meta.cls}`}>{lang === 'en' ? meta.en : meta.hi}</span>;
}
