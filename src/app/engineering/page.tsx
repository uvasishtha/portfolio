import { PageIllustration } from '@/components/PageIllustration';
import { PageFrame } from '@/components/PageFrame';
import { ProjectsList } from '@/components/projects/ProjectEntry';
import { projects } from '@/content/site';

export default function EngineeringPage() {
  return <PageFrame accent="green"><main className="inner-page inner-page--engineering"><div className="content-width">
    <header className="page-intro page-intro--folio"><span className="page-kicker">BUILD SHELF · 03 / 06</span><h1>Software with a job to do</h1><p>Tools and prototypes built around a real question. Open a build card to follow its source or try a live demo where one is available.</p><PageIllustration page="engineering" /></header>
    <ProjectsList list={projects} />
  </div></main></PageFrame>;
}
