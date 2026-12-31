import { projects } from '@/content/site';

type Project = typeof projects[number];

export function ProjectEntry({ project }: { project: Project }) {
  return <article className={`project-entry project-entry--${project.accent}`}>
    <div className="project-meta"><span>{project.category}</span><ul className="tech-list" aria-label={`${project.name} technology stack`}>{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul></div>
    <div className="project-body"><h2>{project.name}</h2><p>{project.description}</p>{'detail' in project && project.detail && <p className="project-detail">{project.detail}</p>}</div>
    <div className="project-links"><a href={project.href} target="_blank" rel="noreferrer">Source <span aria-hidden="true">↗</span></a>{'demo' in project && project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>}</div>
  </article>;
}

export function ProjectsList({ list = projects }: { list?: readonly Project[] }) {
  return <div className="projects-list">{list.map(project => <ProjectEntry key={project.name} project={project} />)}</div>;
}
