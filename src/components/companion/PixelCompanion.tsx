'use client';

import { useEffect, useRef } from 'react';
import { CompanionRenderer } from './CompanionRenderer';

export function PixelCompanion() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const renderer = new CompanionRenderer(canvas, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      return () => renderer.destroy();
    } catch { /* Native canvas text below remains a readable fallback. */ }
  }, []);

  return <div className="companion-scene">
    <canvas ref={canvasRef} className="companion-canvas" aria-label="Pixel courier. Click or press Enter to say hello; drag to move it; it follows the pointer, chases stars, and eventually falls asleep." role="button" tabIndex={0}>A tiny pixel courier in the workshop.</canvas>
    <span className="companion-speech" aria-hidden="true">my pocket pal</span>
  </div>;
}
