import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function PageFrame({ children, accent = 'pink' }: { children: ReactNode; accent?: string }) {
  return <div className={`site-page page-accent--${accent}`}>
    <div className="game-frame"><div className="frame-bevel"><div className="frame-interior">
      <span className="frame-stud frame-stud--nw" aria-hidden="true" /><span className="frame-stud frame-stud--ne" aria-hidden="true" />
      <SiteHeader /><div className="page-enter">{children}</div><SiteFooter />
      <span className="frame-stud frame-stud--sw" aria-hidden="true" /><span className="frame-stud frame-stud--se" aria-hidden="true" />
    </div></div></div>
  </div>;
}
