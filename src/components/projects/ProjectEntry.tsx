import { projects } from '@/content/site';

type Project = typeof projects[number];

export function ProjectEntry({ project }: { project: Project }) {
  return <article className={`project-entry project-entry--${project.accent}`}>
    <div className="project-art" aria-hidden="true">
      <span className="project-art__label">BUILD SHELF · {String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
      <svg viewBox="0 0 132 100" shapeRendering="crispEdges">
        <rect x="17" y="10" width="98" height="69" rx="1" fill="#654531" />
        <rect x="22" y="15" width="88" height="58" fill="#fff4dd" />
        <rect x="27" y="20" width="78" height="48" fill="var(--art-screen)" />
        {project.name === 'GridStream' && <g fill="#fff4dd"><path d="M37 54h7V40h8v14h7V31h8v23h7V26h8v28h7V36h8v18h8v5H37z"/><path d="M36 61h61v2H36z" fill="#654531"/></g>}
        {project.name === 'WattWise SD' && <g fill="#fff4dd"><path d="M67 24h9L64 42h10L54 62l5-16H48z"/><path d="M36 59h62v4H36z" fill="#654531"/></g>}
        {project.name === 'Heatrace' && <g fill="none" stroke="#fff4dd" strokeWidth="5"><path d="M34 48h12l6-13 11 25 9-20 7 8h18"/></g>}
        {project.name === 'Advoc8' && <g fill="#fff4dd"><path d="M58 25h15v11h11v15H73v11H58V51H47V36h11z"/></g>}
        {project.name === 'Food Delivery Analytics' && <g fill="#fff4dd"><path d="M36 30h26v26H36zm8-8h26v26H44zm30 10h24v24H74z"/><path d="M37 60h60v3H37z" fill="#654531"/></g>}
        {project.name === 'TritonBudget' && <g fill="#fff4dd"><circle cx="66" cy="44" r="19"/><path d="M69 32v-5h-5v5c-7 1-10 4-10 9 0 5 4 8 11 9 4 1 6 2 6 4 0 2-2 3-5 3-4 0-7-2-8-5l-6 3c2 5 6 8 12 9v5h5v-5c7-1 11-5 11-10s-4-8-12-10c-4-1-6-2-6-4s2-3 4-3c3 0 6 2 7 4l5-4c-2-3-5-5-9-5"/></g>}
        <rect x="57" y="80" width="18" height="7" fill="#b77b4f"/><rect x="46" y="87" width="40" height="5" fill="#654531"/>
      </svg>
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
