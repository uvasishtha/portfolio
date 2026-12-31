import Image from 'next/image';
import { PageFrame } from '@/components/PageFrame';
import { designWork } from '@/content/site';

export default function DesignPage() {
  return <PageFrame accent="blue"><section className="inner-page"><div className="content-width">
    <header className="page-intro"><span className="retro-label">DESIGN STUDIO · INTERACTION & PRODUCT</span><h1>Make it useful. Make it feel right.</h1><p>Selected product and web design work. These previews link to their original sources so you can explore the full material.</p></header>
    <div className="case-study-grid"><article className="case-study case-study--mudlily"><div className="case-study-meta"><span>01 / TEAM PRESENTATION</span><span>WEB REDESIGN</span></div><h3>{designWork[0].name}</h3><p>{designWork[0].description}</p><a className="mudlily-preview" href={designWork[0].href} target="_blank" rel="noreferrer" aria-label="Open MudLily Clay Studio website redesign presentation"><span className="mudlily-topline">MUDLILY <i>CLAY STUDIO</i></span><span className="mudlily-art" aria-hidden="true"><i /></span><span className="mudlily-preview-copy"><b>made slowly,<br />meant to stay.</b><small>Clay objects for everyday rituals</small></span><span className="mudlily-stamp">FORM / FUNCTION / FEELING</span></a><a className="case-link" href={designWork[0].href} target="_blank" rel="noreferrer">Open original presentation <span aria-hidden="true">↗</span></a></article>
      <article className="case-study case-study--advoc8"><div className="case-study-meta"><span>02 / PRODUCT DESIGN</span><span>HEALTHLINK WINNER</span></div><h3>{designWork[1].name}</h3><p>{designWork[1].description}</p><a className="advoc8-shot" href={designWork[1].href} target="_blank" rel="noreferrer"><Image src="/images/advoc8-dashboard.png" alt="Advoc8 demo dashboard with navigation, a setup reminder, and an empty record state." fill sizes="(max-width: 760px) 100vw, 45vw" unoptimized loading="eager" /><span>OPEN SAMPLE DEMO ↗</span></a><a className="case-link" href={designWork[1].href} target="_blank" rel="noreferrer">Visit the sample demo <span aria-hidden="true">↗</span></a></article></div>
  </div></section></PageFrame>;
}
