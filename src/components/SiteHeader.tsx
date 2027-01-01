'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BrandMark } from './BrandMark';
import { PixelSprite } from './PixelSprite';
import { navigation, siteLinks } from '@/content/site';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return <header className="site-header">
    <Link className="brand" href="/" aria-label="Urvi Vasishtha home" onClick={() => setOpen(false)}>
      <BrandMark />
      <span className="brand-copy"><small>STARLIGHT WORKSHOP</small><span className="brand-name">Urvi Vasishtha</span></span>
    </Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation"
      onClick={() => setOpen(value => !value)}><span aria-hidden="true">{open ? '×' : '≡'}</span>{open ? 'Close' : 'Menu'}</button>
    <nav id="site-navigation" className={'inventory-nav' + (open ? ' is-open' : '')} aria-label="Portfolio navigation">
      {navigation.map(item => <Link key={item.href} href={item.href}
        className={'nav-link nav-link--' + item.color + (pathname === item.href ? ' is-current' : '')}
        aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)}
        onPointerEnter={() => window.dispatchEvent(new CustomEvent('inventory-hover', { detail: item.label }))}
        onPointerLeave={() => window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' }))}
        onFocus={() => window.dispatchEvent(new CustomEvent('inventory-hover', { detail: item.label }))}
        onBlur={() => window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' }))}>
        <PixelSprite name={item.icon} size={22} /><span>{item.label}</span>
      </Link>)}
    </nav>
    <div className="header-actions">
      <a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a>
      <a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn ↗</a>
    </div>
  </header>;
}
