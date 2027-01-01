'use client';

import Link from 'next/link';
import type { RefObject } from 'react';
import { siteLinks } from '@/content/site';
import { PlayerPortrait } from './PlayerPortrait';

export function PlayerCard({ dialogRef, completed, onAbout }: {
  dialogRef: RefObject<HTMLDialogElement | null>; completed: number; onAbout: () => void;
}) {
  return <dialog ref={dialogRef} className="player-card-dialog" aria-labelledby="player-card-title"
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    <div className="player-card-dialog__inner">
      <header className="player-card-dialog__bar"><span>PLAYER FILE · 001</span>
        <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close player file" autoFocus>×</button>
      </header>
      <div className="player-card-dialog__identity">
        <div className="player-card-dialog__portrait"><PlayerPortrait /></div>
        <div><span className="player-card-dialog__eyebrow">WORKSHOP PLAYER</span>
          <h2 id="player-card-title">Urvi Vasishtha</h2><p>Data science · Design · Engineering</p></div>
      </div>
      <div className="player-card-dialog__stats">
        <div><small>LOCATION</small><b>San Diego, CA</b></div>
        <div><small>STUDYING</small><b>UC San Diego</b></div>
        <div><small>SIDE QUESTS</small><b>{completed} / 2 complete</b></div>
      </div>
      <div className="player-card-dialog__actions">
        <Link href="/about" onClick={() => { onAbout(); dialogRef.current?.close(); }}>Meet the maker <span aria-hidden="true">→</span></Link>
        <a href={siteLinks.resume}>Résumé <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </dialog>;
}
