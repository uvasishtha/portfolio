import { projects } from '@/content/site';

type Project = typeof projects[number];

export function ProjectEntry({ project, index, featured = false }: { project: Project; index: number; featured?: boolean }) {
  return <article className={`project-entry project-entry--${project.accent}${featured ? ' is-featured' : ''}`}>
    <div className="project-entry-head"><span className="project-number">{String(index + 1).padStart(2, '0')}</span><span className="retro-label">{project.category}</span></div>
    <div className="project-entry-body">
      <div>
        <h3>{project.name}</h3><p className="project-description">{project.description}</p>
        {'detail' in project && project.detail && <p className="project-detail">{project.detail}</p>}
        <ul className="tech-list" aria-label={`${project.name} technology stack`}>{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
      </div>
      <div className="project-links"><a href={project.href} target="_blank" rel="noreferrer">GitHub repo <span aria-hidden="true">↗</span></a>{'demo' in project && project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>}</div>
    </div>
  </article>;
}

export function ProjectsList({ list = projects, featureFirst = false }: { list?: readonly Project[]; featureFirst?: boolean }) {
  return <div className={`projects-list${featureFirst ? ' has-feature' : ''}`}>{list.map((project, index) => <ProjectEntry key={project.name} project={project} index={index} featured={featureFirst && index === 0} />)}</div>;
}
