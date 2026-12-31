'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navigation, siteLinks } from '@/content/site';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="Urvi's Workshop home" onClick={() => setOpen(false)}>
      <span className="brand-sprite" aria-hidden="true"><i /></span><span>urvi&apos;s workshop</span>
    </Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(value => !value)}>
      <span className="menu-glyph" aria-hidden="true">{open ? '×' : '☰'}</span><span>{open ? 'Close' : 'Menu'}</span>
    </button>
    <nav id="site-navigation" aria-label="Main navigation" className={`main-nav${open ? ' is-open' : ''}`}>
      {navigation.map((item, index) => <Link key={item.href} href={item.href} className={`nav-link${'color' in item ? ` nav-link--${item.color}` : ''}${pathname === item.href ? ' is-current' : ''}`} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)}>
        <span className="nav-index" aria-hidden="true">0{index + 1}</span>{item.label}
      </Link>)}
      <a className="nav-link nav-resume" href={siteLinks.resume} onClick={() => setOpen(false)}><span className="nav-index" aria-hidden="true">↗</span>Résumé</a>
    </nav>
    <a className="header-github" href={siteLinks.github} target="_blank" rel="noreferrer"><span className="pixel-github" aria-hidden="true">⌘</span> GitHub <span aria-hidden="true">↗</span></a>
  </header>;
}
