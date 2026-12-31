import Link from 'next/link';
import { navigation, socialLinks } from '@/content/site';

export function SiteHeader() {
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="Urvi&apos;s Workshop home"><span className="brand-mark" aria-hidden="true">U</span><span>urvi&apos;s workshop</span></Link>
    <nav aria-label="Main navigation" className="main-nav">
      {navigation.map(item => <Link className={`nav-button nav-button--${item.color}`} href={item.href} key={item.href}>{item.label}</Link>)}
    </nav>
    <div className="header-links" aria-label="Professional links">
      {socialLinks.map(link => <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined}>{link.label === 'Résumé on request' ? 'résumé' : link.label.toLowerCase()} <span aria-hidden="true">↗</span></a>)}
    </div>
  </header>;
}
