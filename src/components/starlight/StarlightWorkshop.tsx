'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CursorField } from '@/components/CursorField';
import { FrameCourier } from '@/components/FrameCourier';
import { BrandMark } from '@/components/BrandMark';
import { siteLinks } from '@/content/site';
import { InventoryShelf, type Project } from './InventoryShelf';
import { WorkshopRail } from './WorkshopRail';
import { WorkshopWorld } from './WorkshopWorld';
import { playWorkshopSound, setWorkshopSoundEnabled, type WorkshopSound } from './workshopSound';
import './starlight.css';
import './inventory-workshop.css';

export function StarlightWorkshop() {
  const [night, setNight] = useState(false);
  const [panel, setPanel] = useState<'room' | 'quests' | 'builds'>('room');
  const [sound, setSound] = useState(false);
  const [preview, setPreview] = useState<Project | null>(null);
  const [visited, setVisited] = useState<string[]>([]);

  useEffect(() => {
    const syncPanel = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'room' || hash === 'quests' || hash === 'builds') setPanel(hash);
    };
    const restore = requestAnimationFrame(() => {
      syncPanel();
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
    window.addEventListener('hashchange', syncPanel);
    return () => { cancelAnimationFrame(restore); window.removeEventListener('workshop-sound', onSound); window.removeEventListener('hashchange', syncPanel); setWorkshopSoundEnabled(false); };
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
    <div className="game-frame starlight-frame">
      <FrameCourier />
      <div className="frame-bevel"><div className="frame-interior starlight-screen">
        <span className="frame-stud frame-stud--nw" aria-hidden="true" /><span className="frame-stud frame-stud--ne" aria-hidden="true" />
        <header className="starlight-topbar">
          <Link className="starlight-brand-mark" href="/" aria-label="Urvi Vasishtha home"><BrandMark /></Link>
          <div className="starlight-brand-copy"><span>HI, I&apos;M URVI · PLAYER ONE</span><h1>Starlight <em>Workshop</em></h1></div>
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
            <InventoryShelf preview={preview} onVisit={visit} />
            <nav className="experience-index workshop-panel-tabs" aria-label="Jump to a workshop section">
              <a href="#inventory"><span>01</span>Inventory<i aria-hidden="true">↓</i></a>
              {(['room', 'quests', 'builds'] as const).map(item => <a key={item} href={'#' + item} aria-current={panel === item ? 'location' : undefined}
                onClick={() => { setPanel(item); setPreview(null); requestAnimationFrame(() => document.getElementById(item)?.scrollIntoView({ block: 'nearest' })); }}>
                <span>{item === 'room' ? '02' : item === 'quests' ? '03' : '04'}</span>
                {item === 'room' ? 'Room' : item === 'quests' ? 'Quests' : 'Builds'}<i aria-hidden="true">↓</i>
              </a>)}
            </nav>
            <section id="room" className="room-bezel inline-room" aria-labelledby="room-title">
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
          <div className="starlight-mobile-links" aria-label="Professional links">
            <a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={siteLinks.resume}>Résumé ↗</a>
          </div>
          <span className="starlight-email"><a href={siteLinks.email}>EMAIL URVI ↗</a></span>
        </footer>
        <span className="frame-stud frame-stud--sw" aria-hidden="true" /><span className="frame-stud frame-stud--se" aria-hidden="true" />
      </div></div>
    </div>
  </div>;
}
