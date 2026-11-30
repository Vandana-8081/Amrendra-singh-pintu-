const ALLOWED_TAGS = new Set([
  'p', 'h2', 'h3', 'strong', 'b', 'em', 'i', 'u',
  'ul', 'ol', 'li', 'blockquote', 'a', 'img', 'br', 'div', 'span',
]);

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function sanitizeRichHtml(rawHtml: string): string {
  if (!rawHtml) return '';
  let html = String(rawHtml);
  html = html.replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|svg|math)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '');
  html = html.replace(/<\s*(script|style|iframe|object|embed|form|input|button|meta|link)[^>]*\/?>/gi, '');

  html = html.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (full, tagName: string, attrs: string) => {
    const tag = tagName.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) return '';
    const isClosing = full.startsWith('</');
    if (isClosing) return `</${tag}>`;

    const safeAttrs: string[] = [];

    if (tag === 'a') {
      const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const href = (hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3] ?? '').trim();
      if (/^(https?:\/\/|\/|mailto:|tel:)/i.test(href)) {
        safeAttrs.push(`href="${escapeAttr(href)}"`);
        if (/^https?:\/\//i.test(href)) {
          safeAttrs.push('target="_blank"', 'rel="noopener noreferrer"');
        }
      }
    }

    if (tag === 'img') {
      const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const altMatch = attrs.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      const src = (srcMatch?.[1] ?? srcMatch?.[2] ?? srcMatch?.[3] ?? '').trim();
      if (/^(https?:\/\/|\/)/i.test(src)) {
        safeAttrs.push(`src="${escapeAttr(src)}"`);
        safeAttrs.push(`alt="${escapeAttr(altMatch?.[1] ?? altMatch?.[2] ?? '')}"`);
        safeAttrs.push('loading="lazy"');
      } else {
        return '';
      }
    }

    if (tag === 'p' || tag === 'div' || tag === 'h2' || tag === 'h3') {
      const styleMatch = attrs.match(/\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      const styleVal = (styleMatch?.[1] ?? styleMatch?.[2] ?? '').toLowerCase();
      const alignMatch = styleVal.match(/text-align\s*:\s*(left|center|right|justify)/i);
      if (alignMatch) {
        safeAttrs.push(`style="text-align:${alignMatch[1]}"`);
      }
    }

    const attrStr = safeAttrs.length > 0 ? ` ${safeAttrs.join(' ')}` : '';
    return tag === 'img' || tag === 'br' ? `<${tag}${attrStr} />` : `<${tag}${attrStr}>`;
  });

  return html.trim();
}

export function extractYouTubeId(rawUrl: string): string | null {
  const input = (rawUrl || '').trim();
  if (!input) return null;
  try {
    const u = new URL(input);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    let id = '';
    if (host === 'youtu.be') {
      id = u.pathname.split('/').filter(Boolean)[0] || '';
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') {
        id = u.searchParams.get('v') || '';
      } else if (u.pathname.startsWith('/embed/') || u.pathname.startsWith('/shorts/') || u.pathname.startsWith('/live/')) {
        id = u.pathname.split('/').filter(Boolean)[1] || '';
      }
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}
