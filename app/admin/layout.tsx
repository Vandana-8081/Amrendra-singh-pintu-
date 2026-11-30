import { Suspense, type ReactNode } from 'react';
import type { Metadata } from 'next';
import '../globals.css';
import AdminShell from '../../components/admin/AdminShell';

export const metadata: Metadata = {
  title: 'ब्लॉग प्रबंधन — अमरेंद्र सिंह पिंटू जी',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;500;600;700&family=Mukta:wght@400;500;600;700;800&family=Tiro+Devanagari+Hindi&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="adm-body">
        <Suspense fallback={<div className="adm-loading">लोड हो रहा है...</div>}>
          <AdminShell>{children}</AdminShell>
        </Suspense>
      </body>
    </html>
  );
}
