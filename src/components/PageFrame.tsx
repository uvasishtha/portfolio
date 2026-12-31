import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function PageFrame({ children, accent = 'pink' }: { children: ReactNode; accent?: string }) {
  return <div className={`portfolio-shell page-accent--${accent}`}>
    <SiteHeader />
    <div className="page-content">{children}</div>
    <SiteFooter />
  </div>;
}
