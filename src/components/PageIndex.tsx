'use client';

import { useEffect, useState } from 'react';

export type PageIndexItem = { id: string; label: string };

export function PageIndex({ items, label }: { items: readonly PageIndexItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const update = () => {
      let current = items[0]?.id;
      let closest = -Infinity;
      const hash = window.location.hash.slice(1);
      for (const item of items) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top;
        if (top <= 150 && (top > closest + 1 || (Math.abs(top - closest) <= 1 && item.id === hash))) {
          current = item.id;
          closest = top;
        }
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);

  return <nav className="experience-index page-index" aria-label={label}>
    {items.map((item, index) => <a key={item.id} href={'#' + item.id}
      aria-current={active === item.id ? 'location' : undefined} onClick={() => setActive(item.id)}>
      <span>{String(index + 1).padStart(2, '0')}</span>{item.label}<i aria-hidden="true">↓</i>
    </a>)}
  </nav>;
}
