import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { PageFrame } from '@/components/PageFrame';

export default function ExperiencePage() {
  return <PageFrame accent="yellow"><main className="inner-page inner-page--experience"><div className="content-width">
    <header className="page-intro page-intro--folio"><span className="page-kicker">FIELD JOURNAL · 02 / 06</span><h1>Work, people, and practice</h1><p>A career told in four chapters. Pick a shelf to jump in, or follow the notes as they appear along the way.</p></header>
    <ExperienceTimeline />
  </div></main></PageFrame>;
}
