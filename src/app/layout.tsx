import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Urvi's Workshop — Urvi Vasishtha",
  description: 'Urvi Vasishtha builds thoughtful software and data tools at UC San Diego. Explore engineering, product design, and a little code-drawn world.',
  openGraph: { title: "Urvi's Workshop — Urvi Vasishtha", description: 'Data, thoughtful software, and playful code at UC San Diego.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
