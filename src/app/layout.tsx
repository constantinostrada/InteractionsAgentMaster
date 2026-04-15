import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InteractionsAgentMaster',
  description: 'A modern web application for managing and orchestrating interactive agents.',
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