import Link from 'next/link';
import type { ReactNode } from 'react';

export function PixelButton({ href, children, variant = 'pink', external = false }: { href: string; children: ReactNode; variant?: 'pink' | 'yellow' | 'green' | 'blue'; external?: boolean }) {
  const className = `pixel-button pixel-button--${variant}`;
  if (external) return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
  return <Link className={className} href={href}>{children}<span aria-hidden="true"> →</span></Link>;
}
