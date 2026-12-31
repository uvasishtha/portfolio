'use client';

import { useEffect, useRef, useState } from 'react';
import { CompanionRenderer } from './CompanionRenderer';

const paletteNames = ['Butter', 'Mint', 'Dusk'] as const;

export function PixelCompanion() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [night, setNight] = useState(false);
  const [palette, setPalette] = useState(0);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const renderer = new CompanionRenderer(canvas, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      return () => renderer.destroy();
    } catch { /* Native canvas text below remains a readable fallback. */ }
  }, []);

  const command = (action: 'night' | 'palette' | 'reset') => window.dispatchEvent(new CustomEvent('workshop-control', { detail: action }));

  return <div className={`companion-scene${expanded ? ' is-expanded' : ''}`}>
    <canvas ref={canvasRef} className="companion-canvas" aria-label="Pixel courier. Click or press Enter to say hello; drag to move it; it follows the pointer, chases stars, and eventually falls asleep." role="button" tabIndex={0}>A tiny pixel courier in the workshop.</canvas>
    <span className="companion-speech" aria-hidden="true">hi there!</span>
    <div className="scene-console" role="group" aria-label="Workshop controls">
      <button type="button" aria-pressed={night} onClick={() => { setNight(value => !value); command('night'); }}><span className="control-led" aria-hidden="true" />{night ? 'Moonlight' : 'Daylight'}</button>
      <button type="button" onClick={() => { setPalette(value => (value + 1) % paletteNames.length); command('palette'); }}><span className="control-swatch" aria-hidden="true" />{paletteNames[palette]}</button>
      <button type="button" onClick={() => { setNight(false); setPalette(0); setExpanded(false); command('reset'); }}>Reset</button>
      <button type="button" aria-pressed={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Tuck away' : 'Stretch out'}</button>
    </div>
  </div>;
}
