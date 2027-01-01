import type { Metadata } from 'next';
import './globals.css';
import './portfolio-finish.css';
import './workshop-theme.css';

export const metadata: Metadata = {
  title: 'Starlight Workshop — Urvi Vasishtha',
  description: 'Step inside Urvi Vasishtha’s code-drawn workshop. Explore data science, engineering, and design at UC San Diego.',
  openGraph: { title: 'Starlight Workshop — Urvi Vasishtha', description: 'Explore Urvi Vasishtha’s data science, engineering, and design portfolio, with an optional pixel workshop.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
