import type { MouseEvent } from 'react';

export default function DownloadLink({
  href,
  filename,
  label,
  overlay = false,
  onClick,
}: {
  href: string;
  filename: string;
  label: string;
  overlay?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      className={`download-pill${overlay ? ' download-pill-overlay' : ''}`}
      href={href}
      download={filename}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M5 20h14v-2H5v2ZM11 3h2v8.17l2.59-2.58L17 10l-5 5-5-5 1.41-1.41L11 11.17V3Z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
