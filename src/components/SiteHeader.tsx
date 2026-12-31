'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { PixelSprite } from '@/components/PixelSprite';
import { navigation, siteLinks } from '@/content/site';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const current = navigation.find(item => pathname === item.href) ?? null;
  const active = navigation.find(item => item.label === hovered) ?? current;
  const tilt = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    event.currentTarget.style.setProperty('--mag-x', `${x * 10}px`);
    event.currentTarget.style.setProperty('--mag-y', `${y * 7}px`);
    event.currentTarget.style.setProperty('--tilt-x', `${-y * 13}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${x * 17}deg`);
    event.currentTarget.style.setProperty('--shine-x', `${((x + .5) * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty('--shine-y', `${((y + .5) * 100).toFixed(1)}%`);
  };
  const relax = (event: { currentTarget: HTMLAnchorElement }) => {
    ['--mag-x', '--mag-y', '--tilt-x', '--tilt-y', '--shine-x', '--shine-y'].forEach(name => event.currentTarget.style.removeProperty(name));
  };
  const activate = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    window.dispatchEvent(new CustomEvent('cursor-burst', { detail: { x: event.clientX, y: event.clientY } }));
  };
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="Urvi Vasishtha home" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">u<span>.</span></span><span className="brand-name">urvi&apos;s workshop</span></Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(value => !value)}><span aria-hidden="true">{open ? '×' : '≡'}</span><span>{open ? 'Close' : 'Menu'}</span></button>
    <nav id="site-navigation" className={`inventory-nav${open ? ' is-open' : ''}`} aria-label="Portfolio inventory navigation">
      {navigation.map(item => <Link key={item.href} href={item.href} className={`nav-link nav-link--${item.color} nav-link--${item.icon}${pathname === item.href ? ' is-current' : ''}`} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)} onPointerEnter={() => { setHovered(item.label); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: item.label })); }} onPointerMove={tilt} onPointerDown={activate} onPointerLeave={event => { relax(event); setHovered(null); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' })); }} onFocus={() => { setHovered(item.label); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: item.label })); }} onBlur={event => { relax(event); setHovered(null); window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' })); }}>
        <PixelSprite name={item.icon} size={26} /><span>{item.label}</span>
      </Link>)}
      <span className="inventory-description"><i>{active ? String(navigation.indexOf(active) + 1).padStart(2, '0') : 'HOME'}</i>{active?.detail ?? 'Choose a pocket to explore.'}</span>
    </nav>
    <div className="header-actions"><a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a><a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div>
  </header>;
}
