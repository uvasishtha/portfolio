import Link from 'next/link';
import { siteLinks } from '@/content/site';

export function SiteFooter() {
  return <footer className="site-footer">
    <Link className="footer-brand" href="/">Urvi Vasishtha</Link>
    <span>San Diego, California</span>
    <div className="footer-links"><a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={siteLinks.resume} target="_blank" rel="noreferrer">Résumé ↗</a><a href={siteLinks.email}>Email ↗</a></div>
    <small>© 2026</small>
  </footer>;
}
