'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/content/site';

export function PortfolioContinuing() {
  const pathname = usePathname();
  const index = navigation.findIndex(item => item.href === pathname);
  if (index < 0) return null;
  const next = navigation[(index + 1) % navigation.length];
  return <nav className="portfolio-continuing" aria-label="Continue exploring">
    <div><span>PORTFOLIO ROUTE · {String(index + 1).padStart(2, '0')} / {String(navigation.length).padStart(2, '0')}</span>
      <div className="route-track" aria-hidden="true">{navigation.map((item, i) => <i key={item.href} className={i <= index ? 'is-passed' : ''} />)}</div>
    </div>
    <Link href={next.href}><small>UP NEXT</small><b>{next.label} <span aria-hidden="true">→</span></b></Link>
  </nav>;
}
