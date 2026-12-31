'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { PixelSprite } from '@/components/PixelSprite';
import { navigation, siteLinks } from '@/content/site';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="Urvi Vasishtha home" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">u<span>.</span></span><span className="brand-name">urvi&apos;s workshop</span></Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(value => !value)}><span aria-hidden="true">{open ? '×' : '≡'}</span><span>{open ? 'Close' : 'Menu'}</span></button>
    <nav id="site-navigation" className={`inventory-nav${open ? ' is-open' : ''}`} aria-label="Portfolio inventory navigation">
      {navigation.map(item => <Link key={item.href} href={item.href} className={`nav-link nav-link--${item.color}${pathname === item.href ? ' is-current' : ''}`} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)} onMouseEnter={() => window.dispatchEvent(new CustomEvent('inventory-hover', { detail: item.label }))} onFocus={() => window.dispatchEvent(new CustomEvent('inventory-hover', { detail: item.label }))} onMouseLeave={() => window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' }))} onBlur={() => window.dispatchEvent(new CustomEvent('inventory-hover', { detail: '' }))}>
        <PixelSprite name={item.icon} size={26} /><span>{item.label}</span>
      </Link>)}
    </nav>
    <div className="header-actions"><a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a><a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div>
  </header>;
}
