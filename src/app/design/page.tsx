import Image from 'next/image';
import { PageFrame } from '@/components/PageFrame';
import { designWork } from '@/content/site';

export default function DesignPage() {
  return <PageFrame accent="blue"><main className="inner-page"><div className="content-width">
    <header className="page-intro"><span className="page-kicker">DESIGN</span><h1>Make it useful. Make it feel right.</h1><p>Selected product and web design work, with links to the complete source material.</p></header>
    <div className="case-study-list">
      <article className="case-study case-study--mudlily"><div className="case-study-copy"><p className="case-study-type">Website redesign · Team presentation</p><h2>{designWork[0].name}</h2><p>{designWork[0].description}</p><a className="text-link" href={designWork[0].href} target="_blank" rel="noreferrer">Open the original presentation <span aria-hidden="true">↗</span></a></div>
        <a className="mudlily-preview" href={designWork[0].href} target="_blank" rel="noreferrer" aria-label="Open the MudLily Clay Studio website redesign tech presentation"><span className="mudlily-topline">MUDLILY <i>CLAY STUDIO</i></span><span className="mudlily-art" aria-hidden="true"><i /></span><span className="mudlily-preview-copy"><b>Website redesign</b><small>Tech presentation</small></span></a>
      </article>
      <article className="case-study case-study--advoc8"><div className="case-study-copy"><p className="case-study-type">Product design · HealthLink hackathon winner</p><h2>{designWork[1].name}</h2><p>{designWork[1].description}</p><div className="case-links"><a className="text-link" href={designWork[1].href} target="_blank" rel="noreferrer">Open the sample demo <span aria-hidden="true">↗</span></a><a className="text-link" href={designWork[1].repo} target="_blank" rel="noreferrer">Browse the source <span aria-hidden="true">↗</span></a></div></div>
        <a className="advoc8-shot" href={designWork[1].href} target="_blank" rel="noreferrer"><Image src="/images/advoc8-dashboard.png" alt="Advoc8 sample dashboard showing its navigation, setup reminder, and empty record state." fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized loading="eager" /><span>Open sample demo ↗</span></a>
      </article>
    </div>
  </div></main></PageFrame>;
}
