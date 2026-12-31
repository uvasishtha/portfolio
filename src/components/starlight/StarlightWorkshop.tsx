'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState, type PointerEvent, type KeyboardEvent } from 'react';
import { CursorField } from '@/components/CursorField';
import { FrameCourier } from '@/components/FrameCourier';
import { PixelSprite } from '@/components/PixelSprite';
import { BrandMark } from '@/components/BrandMark';
import { navigation, projects, siteLinks } from '@/content/site';
import { GameIntro } from './GameIntro';
import { WorkshopWorld } from './WorkshopWorld';
import './starlight.css';

export function StarlightWorkshop() {
  const pathname = usePathname();
  const links = useRef<Array<HTMLAnchorElement | null>>([]);
  const [night, setNight] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = navigation.find(item => item.label === hovered) ?? navigation.find(item => item.href === pathname) ?? null;
  const liveBuilds = projects.filter(project => project.name === 'WattWise SD' || project.name === 'Heatrace');

  const tilt = (event: PointerEvent<HTMLAnchorElement>) => {
    const card = event.currentTarget, rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width, py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty('--tilt-x', `${(0.5 - py) * 8}deg`);
    card.style.setProperty('--tilt-y', `${(px - 0.5) * 10}deg`);
    card.style.setProperty('--lift-x', `${(px - .5) * 4}px`);
    card.style.setProperty('--lift-y', `${(py - .5) * 4}px`);
    card.style.setProperty('--glint-x', `${px * 100}%`);
    card.style.setProperty('--glint-y', `${py * 100}%`);
  };
  const relax = (event: { currentTarget: HTMLAnchorElement }) => {
    ['--tilt-x', '--tilt-y', '--lift-x', '--lift-y', '--glint-x', '--glint-y'].forEach(name => event.currentTarget.style.removeProperty(name));
  };
  const burst = (event: PointerEvent<HTMLAnchorElement>) => window.dispatchEvent(new CustomEvent('cursor-burst', { detail: { x: event.clientX, y: event.clientY } }));
  const onInventoryKey = (event: KeyboardEvent<HTMLElement>) => {
    const current = links.current.indexOf(document.activeElement as HTMLAnchorElement);
    if (current < 0) return;
    let next = current;
    if (event.key === 'ArrowRight') next = Math.min(navigation.length - 1, current + 1);
    if (event.key === 'ArrowLeft') next = Math.max(0, current - 1);
    if (event.key === 'ArrowDown') next = Math.min(navigation.length - 1, current + 2);
    if (event.key === 'ArrowUp') next = Math.max(0, current - 2);
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = navigation.length - 1;
    if (next !== current) { event.preventDefault(); links.current[next]?.focus(); }
  };

  return <div className={`site-page starlight-page${night ? ' is-night' : ''}`}>
    <CursorField />
    <div className="game-frame starlight-frame">
      <FrameCourier />
      <div className="frame-bevel"><div className="frame-interior starlight-screen">
        <span className="frame-stud frame-stud--nw" aria-hidden="true" /><span className="frame-stud frame-stud--ne" aria-hidden="true" />
        <header className="starlight-topbar">
          <Link className="starlight-brand-mark" href="/" aria-label="Urvi Vasishtha — home"><BrandMark /></Link>
          <div className="starlight-brand-copy">
            <span>STARLIGHT WORKSHOP · PLAYER ONE</span>
            <h1>Hi, it&apos;s <em>Urvi.</em></h1>
          </div>
          <div className="starlight-links" aria-label="Professional links">
            <a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub <b aria-hidden="true">↗</b></a>
            <a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn <b aria-hidden="true">↗</b></a>
            <a href={siteLinks.resume} target="_blank" rel="noreferrer">Résumé <b aria-hidden="true">↗</b></a>
          </div>
          <button className={`starlight-light${night ? ' is-on' : ''}`} type="button" aria-label={night ? 'Switch to daylight' : 'Switch to moonlight'} aria-pressed={night} onClick={() => setNight(value => !value)}>
            <span className="starlight-light__led" aria-hidden="true" /><span>{night ? 'MOON' : 'SUN'}</span>
          </button>
        </header>

        <main className="starlight-layout">
          <section className="starlight-play" aria-labelledby="room-heading">
            <div className="room-bezel">
              <div className="room-bezel__top"><span id="room-heading"><i /> MAIN ROOM</span><span>DAY <b>01</b> <small>·</small> SAN DIEGO</span></div>
              <WorkshopWorld night={night} />
              <div className="room-bezel__bottom"><span>WASD / ARROWS TO WALK</span><span>NEAR AN OBJECT? <b>PRESS E</b></span></div>
            </div>
          </section>

          <aside className="game-inventory" aria-label="Portfolio inventory">
            <header className="game-inventory__header"><div><span>YOUR POCKETS</span><h2>Inventory</h2></div><b className="item-count">{String(navigation.length).padStart(2, '0')} <i>ITEMS</i></b></header>
            <nav className="game-inventory__grid" aria-label="Portfolio pages" onKeyDown={onInventoryKey} onPointerLeave={() => { setHovered(null); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' })); }}>
              {navigation.map((item, index) => <Link
                key={item.href}
                ref={node => { links.current[index] = node; }}
                href={item.href}
                className={`game-inventory__slot game-inventory__slot--${item.color} game-inventory__slot--${item.icon}${active?.href === item.href ? ' is-active' : ''}`}
                aria-current={pathname === item.href ? 'page' : undefined}
                onPointerEnter={() => { setHovered(item.label); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: item.label })); }}
                onPointerMove={tilt}
                onPointerDown={burst}
                onPointerLeave={event => { relax(event); setHovered(null); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' })); }}
                onFocus={() => { setHovered(item.label); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: item.label })); }}
                onBlur={event => { relax(event); setHovered(null); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' })); }}
              >
                <span className="game-inventory__index">{String(index + 1).padStart(2, '0')}</span>
                <PixelSprite name={item.icon} size={34} />
                <b>{item.label}</b>
                <span className="game-inventory__corner" aria-hidden="true" />
              </Link>)}
            </nav>
            <section className="featured-builds" aria-label="Live project demos"><div className="featured-builds__heading"><span>LIVE BUILDS</span><b>TRY IT OUT ↗</b></div>{liveBuilds.map(project => 'demo' in project && project.demo ? <a className={`featured-build featured-build--${project.accent}`} href={project.demo} target="_blank" rel="noreferrer" key={project.name}><span className="featured-build__sigil" aria-hidden="true">{project.name === 'WattWise SD' ? 'ϟ' : 'H'}</span><span><b>{project.name}</b><small>{project.name === 'WattWise SD' ? 'Energy insights' : 'AI usage analytics'}</small></span><i aria-hidden="true">↗</i></a> : null)}</section>
            <div className="inventory-readout" aria-live="polite">
              <span className="inventory-readout__label">{active ? `SELECTED · ${String(navigation.indexOf(active) + 1).padStart(2, '0')}` : 'SELECT AN ITEM'}</span>
              <p>{active?.detail ?? 'Pick a pocket to open a portfolio page.'}</p>
              <span className="inventory-readout__enter"><kbd>↵</kbd> OPEN ITEM</span>
            </div>
            <div className="inventory-player"><span className="player-chip" aria-hidden="true">U</span><span><b>URVI VASISHTHA</b><small>DATA SCIENCE · UC SAN DIEGO</small></span><span className="online-led" aria-label="In the workshop" /></div>
          </aside>
        </main>

        <footer className="starlight-bottom">
          <span className="starlight-status"><i aria-hidden="true" /> SAVE FILE READY <b>·</b> EXPLORE AT YOUR OWN PACE</span>
          <div className="hardware-controls" aria-label="Workshop controls">
            <button type="button" onClick={() => setNight(value => !value)}><i className={night ? 'hardware-led is-night' : 'hardware-led'} aria-hidden="true" />{night ? 'DAY' : 'NIGHT'}</button>
            <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('workshop-reset'))}>CENTER PLAYER <kbd>R</kbd></button>
          </div>
          <span className="starlight-email"><a href={siteLinks.email}>EMAIL URVI ↗</a></span>
        </footer>
        <span className="frame-stud frame-stud--sw" aria-hidden="true" /><span className="frame-stud frame-stud--se" aria-hidden="true" />
      </div></div>
    </div>
    <GameIntro />
  </div>;
}
