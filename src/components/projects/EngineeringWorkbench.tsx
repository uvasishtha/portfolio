'use client';

import { useState } from 'react';
import { PageIndex } from '@/components/PageIndex';
import { projects, projectId } from '@/content/site';
import { ProjectsList } from './ProjectEntry';

const filters = ['All', 'Python', 'TypeScript', 'JavaScript'] as const;

export function EngineeringWorkbench() {
  const [filter, setFilter] = useState<typeof filters[number]>('All');
  const visible = projects.filter(project => filter === 'All' || project.stack.some(tech => tech === filter));
  return <>
    <div className="workbench-filter" aria-label="Filter projects by language">
      <span>Language</span>
      {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      <small role="status">{visible.length} builds</small>
    </div>
    <PageIndex items={visible.map(project => ({ id: projectId(project.name), label: project.name }))} label="Jump to a project" />
    <ProjectsList list={visible} />
  </>;
}
