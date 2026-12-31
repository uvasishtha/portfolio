import Link from 'next/link';
import { siteLinks } from '@/content/site';

export function SiteFooter() {
  return <footer className="site-footer">
    <Link className="footer-brand" href="/">Urvi&apos;s Workshop <span aria-hidden="true">✿</span></Link>
    <p>Built with curiosity, code, and a few pixels.</p>
    <div className="footer-links"><a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={siteLinks.resume}>Résumé on request ↗</a><a href={siteLinks.email}>Email ↗</a></div>
    <small>© 2026 Urvi Vasishtha · San Diego, CA</small>
  </footer>;
}
