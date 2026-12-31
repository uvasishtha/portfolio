import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Starlight Workshop — Urvi Vasishtha',
  description: 'Step inside Urvi Vasishtha’s code-drawn workshop. Explore data science, engineering, and design at UC San Diego.',
  openGraph: { title: 'Starlight Workshop — Urvi Vasishtha', description: 'A playable little workshop for Urvi Vasishtha’s data science, engineering, and design work.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
