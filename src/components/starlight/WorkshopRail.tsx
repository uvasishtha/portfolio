'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { projects } from '@/content/site';
import { InventoryArt } from './InventoryArt';
import { buildIcons, type Project } from './InventoryShelf';
import { playWorkshopSound } from './workshopSound';

export function WorkshopRail({ onPreview, completed, complete }: {
  onPreview: (project: Project | null) => void; completed: string[]; complete: (id: string) => void;
}) {
  const carousel = useRef<HTMLDivElement>(null);
  const [quest, setQuest] = useState(0);
  const [randomBuild, setRandomBuild] = useState<Project | null>(null);
  const moveQuest = (index: number) => {
    const track = carousel.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    setQuest(index);
    playWorkshopSound('select');
  };
  const roll = () => {
    const choices = projects.filter(project => project.name !== randomBuild?.name);
    setRandomBuild(choices[Math.floor(Math.random() * choices.length)]);
    playWorkshopSound('collect');
  };
  const finish = (id: string) => { complete(id); playWorkshopSound('complete'); };
  return <aside className="workshop-rail" aria-label="Quests and builds">
    <section className="rail-panel quest-carousel" aria-labelledby="quests-title">
      <header className="rail-heading"><div><span>EXPLORER JOURNAL</span><h2 id="quests-title">Side quests</h2></div>
        <b className="quest-progress">{completed.length} / 2</b></header>
      <div className="quest-carousel__track" ref={carousel} onScroll={() => {
        const track = carousel.current;
        if (track) setQuest(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
      }}>
        <article className="quest-slide quest-slide--pink">
          <span className="quest-slide__icon"><InventoryArt icon="profile" /></span>
          <div><small>QUEST 01 {completed.includes('maker') && '· COMPLETE'}</small><h3>Meet the maker</h3>
            <p>Discover who built this little workshop.</p>
            <Link href="/about" onClick={() => finish('maker')}>Visit About ↗</Link></div>
        </article>
        <article className="quest-slide quest-slide--gold">
          <span className="quest-slide__icon"><InventoryArt icon="star" /></span>
          <div><small>QUEST 02 {completed.includes('random') && '· COMPLETE'}</small><h3>Lucky build</h3>
            <p>Roll a random project from the collection.</p>
            <button type="button" onClick={roll}>{randomBuild ? 'Roll again' : 'Roll a build'} ✦</button>
            {randomBuild && <a href={'demo' in randomBuild ? randomBuild.demo : randomBuild.href} target="_blank" rel="noreferrer"
              onClick={() => finish('random')}>Explore {randomBuild.name} ↗</a>}
          </div>
        </article>
      </div>
      <div className="quest-carousel__controls">
        <button type="button" aria-label="Previous quest" onClick={() => moveQuest(Math.max(0, quest - 1))} disabled={quest === 0}>◀</button>
        <span>QUEST {quest + 1} OF 2</span>
        <button type="button" aria-label="Next quest" onClick={() => moveQuest(Math.min(1, quest + 1))} disabled={quest === 1}>▶</button>
      </div>
    </section>

    <section className="rail-panel build-rail" aria-labelledby="builds-title">
      <header className="rail-heading"><div><span>PROJECT SCROLL</span><h2 id="builds-title">Live builds</h2></div><b className="rail-count">{projects.length}</b></header>
      <p className="rail-hint">Explore the workshop catalogue.</p>
      <div className="build-rail__scroll" onMouseLeave={() => onPreview(null)}>
        {projects.map(project => <article key={project.name} className={'build-card build-card--' + project.accent}
          onMouseEnter={() => onPreview(project)} onFocus={() => onPreview(project)}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) onPreview(null); }}>
          <span className="build-card__art"><InventoryArt icon={buildIcons[project.name] ?? 'toolbox'} /></span>
          <div><b>{project.name}</b><small>{project.category}</small>
            <div className="build-card__links">
              {'demo' in project && project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Demo ↗</a>}
              <a href={project.href} target="_blank" rel="noreferrer">Source ↗</a>
            </div>
          </div>
        </article>)}
      </div>
      <div className="scroll-end" aria-hidden="true"><span>✦</span></div>
    </section>
  </aside>;
}
