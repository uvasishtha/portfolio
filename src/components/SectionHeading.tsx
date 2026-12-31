export function SectionHeading({ eyebrow, title, intro, link }: { eyebrow: string; title: string; intro?: string; link?: { href: string; label: string } }) {
  return <div className="section-heading">
    <div><span className="retro-label">{eyebrow}</span><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
    {link && <a className="section-link" href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>}
  </div>;
}
