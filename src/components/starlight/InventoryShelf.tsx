'use client';

import Link from 'next/link';
import { useState } from 'react';
import { navigation, projects } from '@/content/site';
import { InventoryArt, type InventoryIcon } from './InventoryArt';
import { PlayerPortrait } from './PlayerPortrait';
import { playWorkshopSound } from './workshopSound';

export type Project = typeof projects[number];
export const buildIcons: Record<string, InventoryIcon> = {
  GridStream: 'grid', 'WattWise SD': 'energy', Heatrace: 'heat', Advoc8: 'health',
  'Food Delivery Analytics': 'food', TritonBudget: 'budget'
};

export function InventoryShelf({ preview, onVisit, onPlayer }: { preview: Project | null; onVisit: (href: string) => void; onPlayer: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const active = navigation.find(item => item.label === selected);
  return <section className="game-inventory inventory-shelf" aria-labelledby="inventory-heading">
    <header className="inventory-shelf__header">
      <div><span>STARLIGHT WORKSHOP · COLLECTION</span><h2 id="inventory-heading">Inventory</h2></div>
      <button className="inventory-player-badge" type="button" onClick={onPlayer} aria-haspopup="dialog" aria-label="Open Urvi Vasishtha player file"><PlayerPortrait /><span><b>URVI V.</b><small>PLAYER 01 ↗</small></span></button>
    </header>
    <div className="inventory-section__heading"><span>01 / PORTFOLIO ITEMS</span><i /></div>
    <nav className="inventory-tiles" aria-label="Portfolio inventory" onMouseLeave={() => setSelected(null)}>
      {navigation.map((item, index) => <Link key={item.href} href={item.href}
        className={'inventory-tile inventory-tile--' + item.color}
        onMouseEnter={() => setSelected(item.label)} onFocus={() => setSelected(item.label)}
        onBlur={() => setSelected(null)} onClick={() => { onVisit(item.href); playWorkshopSound('open'); }}>
        <span className="inventory-tile__number">{String(index + 1).padStart(2, '0')}</span>
        <span className="inventory-tile__art"><InventoryArt icon={item.icon} /></span>
        <b>{item.label}</b><span className="inventory-tile__arrow" aria-hidden="true">↗</span>
      </Link>)}
    </nav>
    <div className="inventory-readout" aria-live="polite">
      <span className="inventory-readout__label">{active ? 'SELECTED ITEM' : 'COLLECTION GUIDE'}</span>
      <p>{active?.detail ?? 'Choose a pocket to explore the portfolio.'}</p>
    </div>
    {preview && <div className="inventory-preview" aria-hidden="true" key={preview.name}>
      <div className={'inventory-preview__card inventory-preview__card--' + preview.accent}>
        <span>BUILD PREVIEW</span>
        <div className="inventory-preview__art"><InventoryArt icon={buildIcons[preview.name] ?? 'toolbox'} /></div>
        <b>{preview.name}</b><small>{preview.category}</small>
      </div>
    </div>}
  </section>;
}
