'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CursorField } from '@/components/CursorField';
import { PortfolioFrame } from '@/components/PortfolioFrame';
import { BrandMark } from '@/components/BrandMark';
import { siteLinks } from '@/content/site';
import { InventoryShelf, type Project } from './InventoryShelf';
import { WorkshopRail } from './WorkshopRail';
import { GameIntro } from './GameIntro';
import { WorkshopWorld } from './WorkshopWorld';
import { WorkshopHorizon } from './WorkshopHorizon';
import { PlayerCard } from './PlayerCard';
import { playWorkshopSound, setWorkshopSoundEnabled, type WorkshopSound } from './workshopSound';
import './starlight.css';
import './inventory-workshop.css';

export function StarlightWorkshop() {
  const playerCard = useRef<HTMLDialogElement>(null);
  const openPlayer = () => { playerCard.current?.showModal(); playWorkshopSound('open'); };
  const [night, setNight] = useState(false);
  const [panel, setPanel] = useState<'room' | 'quests' | 'builds'>('room');
  const [sound, setSound] = useState(false);
  const [preview, setPreview] = useState<Project | null>(null);
  const [visited, setVisited] = useState<string[]>([]);

  useEffect(() => {
    const restore = requestAnimationFrame(() => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem('starlight-routes') ?? '[]');
        if (Array.isArray(saved)) setVisited(saved.filter((value): value is string => typeof value === 'string'));
      } catch { /* Storage is optional. */ }
    });
    const onSound = (event: Event) => {
      const detail = (event as CustomEvent<WorkshopSound>).detail;
      if (['select', 'open', 'collect', 'complete', 'switch'].includes(detail)) playWorkshopSound(detail);
    };
    window.addEventListener('workshop-sound', onSound);
    return () => { cancelAnimationFrame(restore); window.removeEventListener('workshop-sound', onSound); setWorkshopSoundEnabled(false); };
  }, []);

  const complete = (id: string) => {
    const next = Array.from(new Set([...visited, id])).filter(value => ['maker', 'random'].includes(value));
    setVisited(next);
    try { localStorage.setItem('starlight-routes', JSON.stringify(next)); } catch { /* Storage is optional. */ }
  };
  const visit = (href: string) => { if (href === '/about') complete('maker'); };
  const toggleSound = () => { setWorkshopSoundEnabled(!sound); setSound(!sound); };
  const toggleNight = () => { setNight(!night); playWorkshopSound('switch'); };

  return <div className={'site-page starlight-page' + (night ? ' is-night' : '')}>
    <CursorField />
    <PortfolioFrame>
        <header className="starlight-topbar">
          <Link className="starlight-brand-mark" href="/" aria-label="Urvi Vasishtha home"><BrandMark /></Link>
          <div className="starlight-brand-copy"><span>STARLIGHT WORKSHOP · PLAYER ONE</span><h1>Hi, it&apos;s <button className="player-name-button" type="button" onClick={openPlayer} aria-haspopup="dialog">Urvi.</button></h1></div>
          <WorkshopHorizon />
          <div className="starlight-links" aria-label="Professional links">
            <a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub <b aria-hidden="true">↗</b></a>
            <a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn <b aria-hidden="true">↗</b></a>
            <a href={siteLinks.resume}>Résumé <b aria-hidden="true">↗</b></a>
          </div>
          <button className="starlight-light" type="button" aria-pressed={sound} onClick={toggleSound}>
            <span className="starlight-light__led" aria-hidden="true" /> SOUND {sound ? 'ON' : 'OFF'}
          </button>
          <button className="starlight-light" type="button" aria-label={night ? 'Switch to daylight' : 'Switch to moonlight'} aria-pressed={night} onClick={toggleNight}>
            {night ? 'MOON' : 'SUN'}
          </button>
        </header>

        <main className="starlight-layout inventory-layout" data-panel={panel}>
          <div className="workshop-main">
            <InventoryShelf preview={preview} onVisit={visit} onPlayer={openPlayer} />
            <nav className="workshop-panel-tabs" aria-label="Workshop panels">
              {(['room', 'quests', 'builds'] as const).map(item => <button key={item} type="button"
                aria-pressed={panel === item} onClick={() => { setPanel(item); setPreview(null); }}>
                {item === 'room' ? 'Room' : item === 'quests' ? 'Quests' : 'Builds'}
              </button>)}
            </nav>
            <section className="room-bezel inline-room" aria-labelledby="room-title">
              <div className="room-bezel__top"><span><i /> STARLIGHT ROOM</span><span>PLAYABLE · 01</span></div>
              <div className="inline-room__heading"><h2 id="room-title">Workshop world</h2>
                <div><button type="button" onClick={toggleNight}>{night ? 'Day' : 'Night'}</button>
                <button type="button" onClick={() => window.dispatchEvent(new Event('workshop-reset'))}>Center</button></div>
              </div>
              <WorkshopWorld night={night} />
              <div className="room-bezel__bottom"><span>WASD TO MOVE · E TO INTERACT</span><span>CLICK TO WALK</span></div>
            </section>
          </div>
          <WorkshopRail onPreview={setPreview} completed={visited} complete={complete} />
        </main>
        <footer className="starlight-bottom">
          <span className="starlight-status"><i aria-hidden="true" /> URVI VASISHTHA <b>·</b> DATA SCIENCE · UC SAN DIEGO</span>
          <span className="starlight-email"><a href={siteLinks.email}>EMAIL URVI ↗</a></span>
        </footer>
    </PortfolioFrame>
    <PlayerCard dialogRef={playerCard} completed={visited.length} onAbout={() => complete('maker')} />
    <GameIntro />
  </div>;
}
