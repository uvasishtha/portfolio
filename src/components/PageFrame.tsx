import type { ReactNode } from 'react';
import { WorkshopPassport } from '@/components/WorkshopPassport';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { CursorField } from '@/components/CursorField';
import { FrameCourier } from '@/components/FrameCourier';

export function PageFrame({ children, accent = 'pink' }: { children: ReactNode; accent?: string }) {
  return <div className={`site-page page-accent--${accent}`}>
    <CursorField />
    <div className="game-frame"><FrameCourier /><div className="frame-bevel"><div className="frame-interior">
      <span className="frame-stud frame-stud--nw" aria-hidden="true" /><span className="frame-stud frame-stud--ne" aria-hidden="true" />
      <SiteHeader /><div className="page-enter">{children}</div><WorkshopPassport /><SiteFooter />
      <span className="frame-stud frame-stud--sw" aria-hidden="true" /><span className="frame-stud frame-stud--se" aria-hidden="true" />
    </div></div></div>
  </div>;
}
