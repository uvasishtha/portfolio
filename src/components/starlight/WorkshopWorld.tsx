'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { WorkshopRenderer, type MoveDirection } from './WorkshopRenderer';

const directions: { direction: MoveDirection; label: string; glyph: string }[] = [
  { direction: 'up', label: 'Move up', glyph: '▲' },
  { direction: 'left', label: 'Move left', glyph: '◀' },
  { direction: 'down', label: 'Move down', glyph: '▼' },
  { direction: 'right', label: 'Move right', glyph: '▶' }
];

export function WorkshopWorld({ night }: { night: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<WorkshopRenderer | null>(null);
  const [message, setMessage] = useState('Find five glowing shards to craft a star lantern. Click a shard to walk to it.');
  const [shardsFound, setShardsFound] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [lantern, setLantern] = useState(true);

  useEffect(() => {
    if (!canvas.current) return;
    const instance = new WorkshopRenderer(canvas.current, setMessage, count => {
      setShardsFound(count);
      if (count === 5) setCelebrate(true);
    }, matchMedia('(prefers-reduced-motion: reduce)').matches);
    renderer.current = instance;
    return () => { instance.destroy(); renderer.current = null; };
  }, []);

  useEffect(() => { renderer.current?.setNight(night); }, [night]);

  const hold = (direction: MoveDirection, pressed: boolean) => (event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (pressed && event.type === 'pointerdown') event.currentTarget.setPointerCapture(event.pointerId);
    renderer.current?.setMovement(direction, pressed);
  };

  return <section className="starlight-world" aria-label="Playable workshop scene">
    <div className={`world-viewport${night ? ' is-night' : ''}`}>
      <canvas ref={canvas} className="workshop-canvas" tabIndex={0} role="application" aria-label="Playable top-down pixel workshop. Focus this room and use WASD or the arrow keys to move. Press E near a workshop object to interact. Click a spot or object to walk there." />
      <span className="world-coordinate" aria-hidden="true"><i>ROOM 01</i> · STARLIGHT WORKSHOP</span>
      <span className="world-lamp" aria-hidden="true" />
      {celebrate && <div className="world-celebration" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => <i key={i} style={{
          '--x': `${(i * 37) % 100}%`, '--delay': `${(i % 7) * 55}ms`,
          '--spark-color': ['#ffe599', '#f58baa', '#89cfe9', '#bea6eb'][i % 4]
        } as React.CSSProperties}/>)}
      </div>}
      <div className="world-quest" role="status" aria-live="polite" aria-label={`${shardsFound} of 5 star shards found`}><i aria-hidden="true">✦</i><span>STAR SHARDS</span><b>{String(shardsFound).padStart(2, '0')} / 05</b><span className="world-quest__track" aria-hidden="true"><i style={{ width: `${shardsFound * 20}%` }} /></span></div>
    </div>
    {shardsFound === 5 && <div className="lantern-reward">
      {celebrate && <div className="lantern-celebration" role="status">
        <span className="lantern-sparks" aria-hidden="true">{Array.from({length: 12}, (_, i) => <i key={i} style={{ '--spark': i } as React.CSSProperties}/>)}</span>
        <b>All five shards collected!</b><span>Star lantern crafted.</span>
      </div>}
      <button type="button" aria-pressed={lantern} onClick={() => { setLantern(!lantern); renderer.current?.setLantern(!lantern); }}>
        {lantern ? 'Lantern on' : 'Lantern off'}
      </button>
      {celebrate && <button type="button" onClick={() => setCelebrate(false)} aria-label="Dismiss celebration">×</button>}
    </div>}
    <div className="world-toolbar">
      <p className="world-message" aria-live="polite">{message}</p>
      <span className="world-keyhelp"><kbd>WASD</kbd> move <b>·</b> <kbd>E</kbd> interact <b>·</b> click to walk</span>
      <div className="touch-pad" role="group" aria-label="Touch movement controls">
        {directions.map(({ direction, label, glyph }) => <button key={direction} type="button" aria-label={label} onPointerDown={hold(direction, true)} onPointerUp={hold(direction, false)} onPointerCancel={hold(direction, false)} onLostPointerCapture={hold(direction, false)}>{glyph}</button>)}
        <button className="touch-pad__interact" type="button" aria-label="Interact with nearby object or collect nearby star shard" onPointerDown={event => { event.preventDefault(); renderer.current?.interactNow(); }}>E</button>
      </div>
    </div>
  </section>;
}
