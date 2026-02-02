import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "فخامة الرقمية | LUXE",
  description: "متجر المنتجات الرقمية الفاخرة",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#050505', fontFamily: 'sans-serif' }}>
        {children}
      </body>
    </html>
  );
}