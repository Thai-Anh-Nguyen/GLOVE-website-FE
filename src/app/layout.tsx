import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GLOVE | AI System',
  description: 'Scalable AI-powered system featuring text-to-speech generation.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
