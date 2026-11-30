'use client';
import type { BlogCategory } from '../../lib/blog-types';
import { localizeCategory } from '../../lib/blog-i18n';

export default function BlogFilters({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  lang = 'hi',
}: {
  categories: Array<BlogCategory & { count?: number }>;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  lang?: 'hi' | 'en';
}) {
  const hi = lang === 'hi';
  return (
    <div className="blog-filters-bar">
      <div className="blog-cat-scroll" role="tablist" aria-label={hi ? 'ब्लॉग श्रेणियाँ' : 'Blog categories'}>
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          className={`blog-cat-pill${activeCategory === 'all' ? ' is-active' : ''}`}
          onClick={() => onCategoryChange('all')}
        >
          {hi ? 'सभी' : 'All'}
        </button>
        {categories
          .filter((c) => c.nameEn !== 'Field Visits & Outreach' && localizeCategory(c.name, lang, c.nameEn) !== 'Field Visits & Outreach')
          .map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === c.name}
            className={`blog-cat-pill${activeCategory === c.name ? ' is-active' : ''}`}
            onClick={() => onCategoryChange(c.name)}
          >
            {localizeCategory(c.name, lang, c.nameEn)}
          </button>
          ))}
      </div>

      <div className="blog-search-wrap">
        <svg className="blog-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          className="blog-search-field"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={hi ? 'लेख खोजें...' : 'Search articles...'}
          aria-label={hi ? 'लेख खोजें' : 'Search articles'}
        />
        {searchQuery ? (
          <button
            type="button"
            className="blog-search-reset"
            onClick={() => onSearchChange('')}
            aria-label={hi ? 'खोज साफ़ करें' : 'Clear search'}
          >
            ×
          </button>
        ) : null}
      </div>
    </div>
  );
}
