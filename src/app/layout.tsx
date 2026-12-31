import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Urvi's Workshop — Urvi Vasishtha",
  description: 'A little corner of the internet by Urvi Vasishtha — data science, thoughtful software, and playful design at UC San Diego.',
  openGraph: { title: "Urvi's Workshop", description: 'I build things with data, code & creativity.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
