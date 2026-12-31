'use client';

import { useEffect, useRef } from 'react';

type Pixel = { x: number; y: number; vx: number; vy: number; age: number; color: string; size: number };
const colors = ['#f58baa', '#ffd66b', '#89cfe9', '#bea6eb', '#9acb79'];

export function CursorField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;

    let particles: Pixel[] = [];
    let frame = 0;
    let last = 0;
    let lastPoint = { x: 0, y: 0 };
    let lastSpawn = 0;
    const resize = () => {
      canvas.width = Math.round(innerWidth);
      canvas.height = Math.round(innerHeight);
      context.imageSmoothingEnabled = false;
    };
    const burst = (x: number, y: number, count = 6) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.PI * 2 * i / count;
        particles.push({ x, y, vx: Math.cos(angle) * (17 + Math.random() * 12), vy: Math.sin(angle) * (17 + Math.random() * 12) - 8, age: 0, color: colors[Math.floor(Math.random() * colors.length)], size: i % 3 === 0 ? 3 : 2 });
      }
      particles = particles.slice(-42);
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
    };
    const onPointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
      const now = performance.now();
      if (now - lastSpawn > 34 && Math.hypot(event.clientX - lastPoint.x, event.clientY - lastPoint.y) > 28) {
        burst(event.clientX, event.clientY, 1);
        lastSpawn = now;
        lastPoint = { x: event.clientX, y: event.clientY };
      }
    };
    const onBurst = (event: Event) => {
      const { x, y } = (event as CustomEvent<{ x: number; y: number }>).detail;
      burst(x, y, 9);
    };
    function draw(now: number) {
      const ctx = context!;
      const surface = canvas!;
      const delta = Math.min((now - last) / 1000, .04);
      last = now;
      ctx.clearRect(0, 0, surface.width, surface.height);
      particles = particles.filter(particle => particle.age < .72);
      for (const particle of particles) {
        particle.age += delta;
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vy += 24 * delta;
        ctx.globalAlpha = Math.max(0, 1 - particle.age / .72);
        ctx.fillStyle = particle.color;
        ctx.fillRect(Math.round(particle.x), Math.round(particle.y), particle.size, particle.size);
      }
      ctx.globalAlpha = 1;
      if (particles.length) frame = requestAnimationFrame(draw);
      else frame = 0;
    }

    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', onPointer, { passive: true });
    addEventListener('cursor-burst', onBurst);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onPointer);
      removeEventListener('cursor-burst', onBurst);
    };
  }, []);

  return <div className="cursor-field" aria-hidden="true"><span className="cursor-light" /><canvas ref={canvasRef} /></div>;
}
