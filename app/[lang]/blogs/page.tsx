import type { Metadata } from 'next';
import type { Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import { listCategoriesWithCounts, listPublicBlogs } from '../../../lib/blog-store';
import BlogsExplorer from '../../../components/blogs/BlogsExplorer';
import PageBanner from '../../../components/PageBanner';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'blogs');
}

export default async function BlogsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';

  const [initialData, categories] = await Promise.all([
    listPublicBlogs({ page: 1, limit: 6 }),
    listCategoriesWithCounts(),
  ]);

  return (
    <>
      <PageBanner
        lang={lang}
        crumbLabel={hi ? 'विचार एवं ब्लॉग' : 'Blogs'}
        tag={hi ? 'विचार, विकास एवं जनसंपर्क' : 'Thoughts & Public Affairs'}
        title={hi ? 'विचार एवं ब्लॉग' : 'Thoughts & Blogs'}
        subtitle={
          hi
            ? 'जनसेवा, विकास, जनसंपर्क और जनहित से जुड़े विचार एवं लेख'
            : 'Articles and reflections on public service, development, outreach and public welfare'
        }
        imageSrc="/assets/img/banner/blogs%20banner%20desk.png"
        mobileImageSrc="/assets/img/banner/blog%20banner%20mobile.png"
        imageAlt={hi ? 'विचार एवं ब्लॉग बैनर' : 'Thoughts and blogs banner'}
        fitImageHeight
        bannerClassName="pg-banner-blog-image"
        showBreadcrumb={false}
      />
      <section className="blog-list-section">
        <BlogsExplorer
          initialItems={initialData.items}
          initialFeatured={initialData.featured}
          initialHasMore={initialData.hasMore}
          initialCategories={categories}
          lang={lang}
        />
      </section>
    </>
  );
}
