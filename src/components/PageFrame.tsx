import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function PageFrame({ children, accent = 'pink' }: { children: ReactNode; accent?: string }) {
  return <main className={`site-page page-accent--${accent}`}><SiteHeader />{children}<SiteFooter /></main>;
}
