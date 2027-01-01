import { PageIllustration } from '@/components/PageIllustration';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { PageFrame } from '@/components/PageFrame';

export default function ExperiencePage() {
  return <PageFrame accent="yellow"><main className="inner-page inner-page--experience"><div className="content-width">
    <header className="page-intro page-intro--folio"><span className="page-kicker">EXPERIENCE · 02 / 06</span><h1>Experience</h1><p>Product, engineering, design, and community work at UC San Diego and beyond. Jump to a chapter or scan the highlights below.</p><PageIllustration page="experience" /></header>
    <ExperienceTimeline />
  </div></main></PageFrame>;
}
