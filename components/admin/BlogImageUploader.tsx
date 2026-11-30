'use client';
import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];

export default function BlogImageUploader({
  value,
  onChange,
  label = 'फ़ीचर्ड इमेज',
  hint = 'अनुशंसित अनुपात 16:10 (जैसे 1200×750 px) · JPG, PNG या WebP (अधिकतम 5 MB)',
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function uploadFile(file: File): Promise<void> {
    setError('');
    if (!ALLOWED.includes(file.type)) {
      setError('केवल JPG, PNG या WebP इमेज फ़ाइलें ही अपलोड करें।');
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('इमेज का आकार 5 MB से कम होना चाहिए।');
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Upload failed');
      }
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'इमेज अपलोड विफल रहा।');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function onFileChange(e: ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files?.[0];
    if (file) void uploadFile(file);
  }

  function onDrop(e: DragEvent<HTMLDivElement>): void {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void uploadFile(file);
  }

  return (
    <div className="adm-uploader">
      <span className="adm-label">{label}</span>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={onFileChange}
      />

      {value ? (
        <div className="adm-upload-preview">
          <img src={value} alt={label} />
          <div className="adm-upload-actions">
            <button type="button" className="adm-btn-secondary" onClick={() => inputRef.current?.click()} disabled={uploading}>
              {uploading ? 'अपलोड हो रहा है...' : 'इमेज बदलें'}
            </button>
            <button type="button" className="adm-btn-danger-ghost" onClick={() => onChange('')} disabled={uploading}>
              हटाएँ
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`adm-dropzone${dragging ? ' is-dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" x2="12" y1="3" y2="15" />
          </svg>
          <strong>{uploading ? 'अपलोड हो रहा है...' : 'इमेज यहाँ ड्रैग करें या ब्राउज़ करें'}</strong>
          <small>{hint}</small>
        </div>
      )}

      {error ? <p className="adm-error-msg" role="alert">{error}</p> : null}
    </div>
  );
}
