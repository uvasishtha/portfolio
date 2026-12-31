import { PageFrame } from '@/components/PageFrame';
import { ProjectsList } from '@/components/projects/ProjectEntry';
import { projects } from '@/content/site';

export default function EngineeringPage() {
  return <PageFrame accent="green"><main className="inner-page"><div className="content-width">
    <header className="page-intro"><span className="page-kicker">ENGINEERING</span><h1>Software with a job to do</h1><p>Data systems, product prototypes, and applied analysis. Each project links to its source; live demos are labeled where available.</p></header>
    <ProjectsList list={projects} />
  </div></main></PageFrame>;
}
