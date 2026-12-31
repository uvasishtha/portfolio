import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { PageFrame } from '@/components/PageFrame';

export default function ExperiencePage() {
  return <PageFrame accent="yellow"><main className="inner-page inner-page--experience"><div className="content-width">
    <header className="page-intro page-intro--folio"><span className="page-kicker">QUEST JOURNAL · 02 / 06</span><h1>Work, people, and practice</h1><p>Projects are only part of the story. These are the teams, communities, and experiences that have shaped how I work.</p></header>
    <ExperienceTimeline />
  </div></main></PageFrame>;
}
