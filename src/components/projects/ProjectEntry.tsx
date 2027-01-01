import { projects, projectId } from '@/content/site';
import { InventoryArt, type InventoryIcon } from '@/components/starlight/InventoryArt';

type Project = typeof projects[number];
const projectArt: Record<Project['name'], InventoryIcon> = {
  GridStream: 'grid', 'WattWise SD': 'energy', Heatrace: 'heat',
  Advoc8: 'health', 'Food Delivery Analytics': 'food', TritonBudget: 'budget'
};

export function ProjectEntry({ project }: { project: Project }) {
  return <article id={projectId(project.name)} className={`project-entry project-entry--${project.accent}`}>
    <div className="project-art" aria-hidden="true">
      <span className="project-art__label">BUILD SHELF · {String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
      <div className="project-art__scene">
        <svg viewBox="0 0 132 100" shapeRendering="crispEdges">
          <path fill="#654531" d="M9 12h114v64H9z"/>
          <path fill="#e3b67f" d="M12 15h108v58H12z"/>
          <path fill="var(--art-screen)" d="M16 19h100v48H16z"/>
          <path fill="#fff4dd44" d="M20 23h91v2H20zM20 31h91v1H20zM20 41h91v1H20zM20 51h91v1H20z"/>
          <path fill="#654531" d="M19 61h95v2H19zM57 76h18v9H57zM43 85h46v5H43z"/>
          <path fill="#b77b4f" d="M59 77h14v6H59zM47 85h38v2H47z"/>
          <path fill="#f9d66b" d="M110 69h4v3h-4z"/>
          <path fill="#fff4dd" d="M13 16h105v1H13z"/>
        </svg>
        <div className="project-art__icon"><InventoryArt icon={projectArt[project.name]} size={52}/></div>
      </div>
      <span className="project-art__lights"><i/><i/><i/></span>
    </div>
    <div className="project-content"><div className="project-meta"><span>{project.category}</span><span className="project-build-state"><i aria-hidden="true" /> BUILD LOG</span></div>
      <div className="project-body"><h2>{project.name}</h2><p>{project.description}</p>{'detail' in project && project.detail && <p className="project-detail">{project.detail}</p>}</div>
      <ul className="tech-list" aria-label={`${project.name} technology stack`}>{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
      <div className="project-links"><a href={project.href} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>{'demo' in project && project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Try the demo <span aria-hidden="true">↗</span></a>}</div>
    </div>
  </article>;
}

export function ProjectsList({ list = projects }: { list?: readonly Project[] }) {
  return <div className="projects-list">{list.map(project => <ProjectEntry key={project.name} project={project} />)}</div>;
}
