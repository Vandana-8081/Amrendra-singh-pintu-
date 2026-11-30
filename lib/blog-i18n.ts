import type { BlogPost } from './blog-types';
import type { Lang } from './site';

export const CATEGORY_EN_MAP: Record<string, string> = {
  'जनसेवा एवं सामाजिक कार्य': 'Public Service & Social Work',
  'क्षेत्र भ्रमण / जनसंपर्क': 'Field Visits & Outreach',
  'विकास कार्य': 'Development Works',
  'सरकारी योजनाएँ': 'Government Schemes',
  'संगठन / कार्यक्रम': 'Organisation & Programmes',
  'विचार एवं लेख': 'Thoughts & Articles',
};

export function localizeCategory(name: string, lang: Lang, nameEn?: string): string {
  if (lang !== 'en') return name;
  return nameEn || CATEGORY_EN_MAP[name] || name;
}

export function localizePost(post: BlogPost, lang: Lang) {
  if (lang !== 'en') {
    return {
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      location: post.location,
      author: post.author,
      quote: post.quote,
      tags: post.tags,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
    };
  }
  return {
    title: post.titleEn || post.title,
    excerpt: post.excerptEn || post.excerpt,
    content: post.contentEn || post.content,
    category: CATEGORY_EN_MAP[post.category] || post.category,
    location: post.locationEn || post.location,
    author: post.authorEn || (post.author === 'अमरेंद्र सिंह पिंटू जी' ? 'Amarendra Singh Pintu Ji' : post.author),
    quote: post.quoteEn || post.quote,
    tags: post.tagsEn && post.tagsEn.length > 0 ? post.tagsEn : post.tags,
    seoTitle: post.seoTitleEn || post.seoTitle,
    seoDescription: post.seoDescriptionEn || post.seoDescription,
  };
}
