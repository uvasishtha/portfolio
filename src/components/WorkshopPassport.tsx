'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { InventoryArt, type InventoryIcon } from '@/components/starlight/InventoryArt';
import { playWorkshopSound } from '@/components/starlight/workshopSound';

const pages: { href: string; name: string; icon: InventoryIcon }[] = [
  { href: '/about', name: 'About', icon: 'profile' },
  { href: '/experience', name: 'Experience', icon: 'journal' },
  { href: '/engineering', name: 'Engineering', icon: 'toolbox' },
  { href: '/design', name: 'Design', icon: 'sketchbook' },
  { href: '/contact', name: 'Contact', icon: 'letter' }
];
const storageKey = 'starlight-passport';

export function WorkshopPassport() {
  const pathname = usePathname();
  const [stamps, setStamps] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const page = pages.find(item => item.href === pathname);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
        if (Array.isArray(value)) setStamps(value.filter((id): id is string => typeof id === 'string' && pages.some(item => item.href === id)));
      } catch { /* The passport works for this visit without storage. */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  if (!page) return null;
  const stamp = () => {
    if (stamps.includes(page.href)) return;
    const next = [...stamps, page.href];
    setStamps(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Optional storage. */ }
    playWorkshopSound('collect');
  };
  return <aside className="workshop-passport" aria-label="Workshop passport">
    <div className="passport-heading">
      <div><span>COLLECTION BOOK</span><h2>Workshop passport</h2></div>
      <button type="button" onClick={stamp} disabled={stamps.includes(page.href)}>
        {stamps.includes(page.href) ? 'Page stamped ✓' : 'Stamp this page'}
      </button>
      <button type="button" aria-expanded={open} aria-controls="passport-stamps" onClick={() => setOpen(!open)}>
        {open ? 'Close book' : `View stamps · ${stamps.length}/${pages.length}`}
      </button>
    </div>
    {open && <div className="passport-stamps" id="passport-stamps">
      {pages.map(item => <Link key={item.href} href={item.href} className={stamps.includes(item.href) ? 'is-stamped' : ''} onClick={() => setOpen(false)}>
        <InventoryArt icon={item.icon} size={38}/><b>{item.name}</b><small>{stamps.includes(item.href) ? 'Stamped' : 'Unstamped'}</small>
      </Link>)}
    </div>}
  </aside>;
}
