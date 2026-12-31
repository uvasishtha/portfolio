'use client';

import { useEffect, useRef } from 'react';
import { PixelWorldRenderer } from './renderer';

export function PixelWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      const renderer = new PixelWorldRenderer(canvas, reducedMotion);
      return () => renderer.destroy();
    } catch {
      return undefined;
    }
  }, []);
  return <canvas ref={canvasRef} className="pixel-world-canvas" role="img" tabIndex={0} aria-label="An original code-drawn floating pixel island with grassy layers, tiny trees, a wandering character, drifting clouds, water, and stars. Move the pointer to gently draw the island pixels close; click or press Enter to send a small burst through the world." />;
}
