'use client';
import { useEffect, useRef, useState } from 'react';

export default function BlogEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploadingImg, setUploadingImg] = useState(false);

  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (el.innerHTML !== value && document.activeElement !== el) {
      el.innerHTML = value || '<p></p>';
    }
  }, [value]);

  function sync(): void {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }

  function exec(cmd: string, arg?: string): void {
    editorRef.current?.focus();
    document.execCommand(cmd, false, arg);
    sync();
  }

  function insertLink(): void {
    const url = window.prompt('लिंक URL दर्ज करें (https://...):', 'https://');
    if (url && /^https?:\/\//i.test(url.trim())) {
      exec('createLink', url.trim());
    }
  }

  async function handleInlineImage(file: File): Promise<void> {
    setUploadingImg(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = (await res.json()) as { url?: string };
      if (res.ok && data.url) {
        exec('insertImage', data.url);
      }
    } finally {
      setUploadingImg(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div className="adm-editor">
      <div className="adm-editor-toolbar" role="toolbar" aria-label="लेख संपादक टूलबार">
        <button type="button" title="Bold" onClick={() => exec('bold')}><b>B</b></button>
        <button type="button" title="Italic" onClick={() => exec('italic')}><i>I</i></button>
        <span className="adm-tb-sep" aria-hidden="true" />
        <button type="button" title="Heading 2" onClick={() => exec('formatBlock', '<h2>')}>H2</button>
        <button type="button" title="Heading 3" onClick={() => exec('formatBlock', '<h3>')}>H3</button>
        <button type="button" title="Paragraph" onClick={() => exec('formatBlock', '<p>')}>P</button>
        <span className="adm-tb-sep" aria-hidden="true" />
        <button type="button" title="Bullet list" onClick={() => exec('insertUnorderedList')}>• सूची</button>
        <button type="button" title="Numbered list" onClick={() => exec('insertOrderedList')}>1. सूची</button>
        <button type="button" title="Quote" onClick={() => exec('formatBlock', '<blockquote>')}>“ उद्धरण</button>
        <span className="adm-tb-sep" aria-hidden="true" />
        <button type="button" title="Align Left" onClick={() => exec('justifyLeft')}>बाएँ</button>
        <button type="button" title="Align Center" onClick={() => exec('justifyCenter')}>मध्य</button>
        <button type="button" title="Align Right" onClick={() => exec('justifyRight')}>दाएँ</button>
        <span className="adm-tb-sep" aria-hidden="true" />
        <button type="button" title="Insert Link" onClick={insertLink}>🔗 लिंक</button>
        <button type="button" title="Insert Image" onClick={() => fileRef.current?.click()} disabled={uploadingImg}>
          {uploadingImg ? 'अपलोड...' : '🖼 इमेज'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleInlineImage(f);
          }}
        />
      </div>

      <div
        ref={editorRef}
        className="adm-editor-canvas"
        contentEditable
        suppressContentEditableWarning
        onInput={sync}
        onBlur={sync}
        aria-label="लेख सामग्री"
        data-placeholder="यहाँ अपना लेख लिखें (हिंदी / देवनागरी समर्थित)..."
      />
    </div>
  );
}
