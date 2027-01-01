import { PageIndex } from '@/components/PageIndex';
import { PageIllustration } from '@/components/PageIllustration';
import Image from 'next/image';
import { PageFrame } from '@/components/PageFrame';
import { designWork } from '@/content/site';

const sections = [{ id: 'mudlily', label: 'MudLily' }, { id: 'advoc8', label: 'Advoc8' }];

export default function DesignPage() {
  return <PageFrame accent="blue"><main className="inner-page inner-page--design"><div className="content-width">
    <header className="page-intro page-intro--folio"><span className="page-kicker">SKETCHBOOK · 04 / 06</span><h1>Make it useful. Make it feel right.</h1><p>Selected product and web work, collected as a couple of open sketchbook spreads.</p><PageIllustration page="design" /></header>
    <PageIndex items={sections} label="Design case studies" />
    <div className="case-study-list">
      <article id="mudlily" className="case-study case-study--mudlily"><div className="case-study-copy"><span className="design-spread-number">SPREAD 01 · WEB</span><p className="case-study-type">Website redesign · Team presentation</p><h2>{designWork[0].name}</h2><p>{designWork[0].description}</p><div className="design-tags"><span>Clay studio</span><span>Visual direction</span><span>Live website</span></div><a className="text-link" href={designWork[0].href} target="_blank" rel="noreferrer">Open the original presentation <span aria-hidden="true">↗</span></a></div>
        <a className="mudlily-preview" href={designWork[0].href} target="_blank" rel="noreferrer" aria-label="Open the MudLily Clay Studio website redesign tech presentation"><span className="mudlily-topline">MUDLILY <i>CLAY STUDIO</i></span><span className="mudlily-art" aria-hidden="true"><i /></span><span className="mudlily-preview-copy"><b>Website redesign</b><small>Tech presentation</small></span></a>
      </article>
      <article id="advoc8" className="case-study case-study--advoc8"><div className="case-study-copy"><span className="design-spread-number">SPREAD 02 · PRODUCT</span><p className="case-study-type">Product design · HealthLink hackathon winner</p><h2>{designWork[1].name}</h2><p>{designWork[1].description}</p><div className="design-tags"><span>Symptom tracking</span><span>Evidence Brief</span><span>Communication tool</span></div><div className="case-links"><a className="text-link" href={designWork[1].href} target="_blank" rel="noreferrer">Open the sample demo <span aria-hidden="true">↗</span></a><a className="text-link" href={designWork[1].repo} target="_blank" rel="noreferrer">Browse the source <span aria-hidden="true">↗</span></a></div></div>
        <a className="advoc8-shot" href={designWork[1].href} target="_blank" rel="noreferrer"><Image src="/images/advoc8-dashboard.png" alt="Advoc8 sample dashboard showing its navigation, setup reminder, and empty record state." fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized loading="eager" /><span>Open sample demo ↗</span></a>
      </article>
    </div>
  </div></main></PageFrame>;
}
