import type { ReactNode } from 'react';
import { FrameCourier } from './FrameCourier';

/** The same physical shell surrounds the workshop and every portfolio page. */
export function PortfolioFrame({ children, workshop = false }: { children: ReactNode; workshop?: boolean }) {
  return <div className={'game-frame portfolio-frame' + (workshop ? ' starlight-frame' : '')}>
    <FrameCourier />
    <div className="frame-bevel"><div className={'frame-interior' + (workshop ? ' starlight-screen' : '')}>
      <span className="frame-stud frame-stud--nw" aria-hidden="true" />
      <span className="frame-stud frame-stud--ne" aria-hidden="true" />
      {children}
      <span className="frame-stud frame-stud--sw" aria-hidden="true" />
      <span className="frame-stud frame-stud--se" aria-hidden="true" />
    </div></div>
  </div>;
}
