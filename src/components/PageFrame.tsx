import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { CursorField } from '@/components/CursorField';
import { PortfolioFrame } from '@/components/PortfolioFrame';
import { PortfolioContinuing } from '@/components/PortfolioContinuing';

export function PageFrame({ children, accent = 'pink' }: { children: ReactNode; accent?: string }) {
  return <div className={`site-page page-accent--${accent}`}>
    <CursorField />
    <PortfolioFrame>
      <SiteHeader /><div className="page-enter">{children}</div><PortfolioContinuing /><SiteFooter />
    </PortfolioFrame>
  </div>;
}
