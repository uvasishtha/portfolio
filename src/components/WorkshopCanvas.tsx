'use client';

import { useEffect, useRef } from 'react';
import { WorkshopRenderer } from '@/engine/WorkshopRenderer';

export function WorkshopCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<WorkshopRenderer | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      const renderer = new WorkshopRenderer(canvas, '/images/workshop-scene.png', reducedMotion);
      rendererRef.current = renderer;
      return () => { renderer.destroy(); rendererRef.current = null; };
    } catch {
      return undefined;
    }
  }, []);

  return <button className="workshop-canvas-button" type="button" aria-label="Interactive workshop pixel artwork. Move your pointer to push the pixels aside, or activate to send a small burst through the scene and watch it rebuild." onClick={event => {
    if (event.detail === 0) rendererRef.current?.triggerFromKeyboard();
  }}>
    <canvas ref={canvasRef} className="workshop-canvas" />
  </button>;
}
