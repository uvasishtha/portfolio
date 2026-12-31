import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { PageFrame } from '@/components/PageFrame';

export default function ExperiencePage() {
  return <PageFrame accent="yellow"><main className="inner-page"><div className="content-width">
    <header className="page-intro"><span className="page-kicker">EXPERIENCE</span><h1>Work, people, and practice</h1><p>A short record of the places I’ve contributed, the communities I’ve learned with, and the recognition I’ve earned along the way.</p></header>
    <ExperienceTimeline />
  </div></main></PageFrame>;
}
