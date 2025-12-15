import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '네이버 키워드 검색',
  description: '네이버 검색 API를 활용한 통합 키워드 검색 도구',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
