'use client';

import { useEffect, useRef } from 'react';

const palette: Record<string, string> = {
  About: '#f58baa', Experience: '#ffd66b', Engineering: '#9acb79',
  Design: '#89cfe9', Contact: '#bea6eb', 'Résumé': '#e2ae72'
};

const sprite = [
  '..GG..', '.GGGG.', 'BBBBBB', 'BYYYYB', 'BYPYYB', 'BYYYYB', 'BBBBBB', '.B..B.', '..BB..'
];

export function FrameCourier() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    const frame = canvas?.parentElement;
    if (!canvas || !context || !frame) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0, height = 0, dpr = 1, distance = 0, previous = 0, raf = 0;
    let visible = !document.hidden;
    let accent = palette['Résumé'];
    let pointer: { x: number; y: number } | null = null;

    const resize = () => {
      const bounds = frame.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      width = bounds.width; height = bounds.height;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = false;
      if (!raf && visible && !reduce) raf = requestAnimationFrame(draw);
      else if (reduce) draw(performance.now());
    };

    function pointAt(progress: number) {
      const margin = 17;
      const radius = 10;
      const straightX = Math.max(0, width - margin * 2 - radius * 2);
      const straightY = Math.max(0, height - margin * 2 - radius * 2);
      const arc = Math.PI * radius / 2;
      const total = 2 * (straightX + straightY) + 4 * arc;
      let d = ((progress % total) + total) % total;
      if (d < straightX) return { x: margin + radius + d, y: margin, a: 0, total };
      d -= straightX;
      if (d < arc) { const a = -Math.PI / 2 + d / radius; return { x: width - margin - radius + Math.cos(a) * radius, y: margin + radius + Math.sin(a) * radius, a: a + Math.PI / 2, total }; }
      d -= arc;
      if (d < straightY) return { x: width - margin, y: margin + radius + d, a: Math.PI / 2, total };
      d -= straightY;
      if (d < arc) { const a = d / radius; return { x: width - margin - radius + Math.cos(a) * radius, y: height - margin - radius + Math.sin(a) * radius, a: a + Math.PI / 2, total }; }
      d -= arc;
      if (d < straightX) return { x: width - margin - radius - d, y: height - margin, a: Math.PI, total };
      d -= straightX;
      if (d < arc) { const a = Math.PI / 2 + d / radius; return { x: margin + radius + Math.cos(a) * radius, y: height - margin - radius + Math.sin(a) * radius, a: a + Math.PI / 2, total }; }
      d -= arc;
      if (d < straightY) return { x: margin, y: height - margin - radius - d, a: -Math.PI / 2, total };
      d -= straightY;
      const a = Math.PI + d / radius;
      return { x: margin + radius + Math.cos(a) * radius, y: margin + radius + Math.sin(a) * radius, a: a + Math.PI / 2, total };
    }

    function draw(now: number) {
      const ctx = context!;
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = previous ? Math.min((now - previous) / 1000, .04) : 0;
      previous = now;
      const current = pointAt(distance);
      const localPointer = pointer;
      const separation = localPointer ? Math.hypot(current.x - localPointer.x, current.y - localPointer.y) : Infinity;
      if (!reduce) distance += dt * (132 + Math.max(0, 105 * (1 - separation / 150)));

      ctx.clearRect(0, 0, width, height);
      const margin = 17, radius = 10;
      ctx.beginPath();
      ctx.moveTo(margin + radius, margin);
      ctx.lineTo(width - margin - radius, margin);
      ctx.quadraticCurveTo(width - margin, margin, width - margin, margin + radius);
      ctx.lineTo(width - margin, height - margin - radius);
      ctx.quadraticCurveTo(width - margin, height - margin, width - margin - radius, height - margin);
      ctx.lineTo(margin + radius, height - margin);
      ctx.quadraticCurveTo(margin, height - margin, margin, height - margin - radius);
      ctx.lineTo(margin, margin + radius);
      ctx.quadraticCurveTo(margin, margin, margin + radius, margin);
      ctx.setLineDash([1, 8]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 238, 196, .24)';
      ctx.stroke();
      ctx.setLineDash([]);
      for (let index = 7; index > 0; index--) {
        const point = pointAt(distance - index * 7);
        ctx.globalAlpha = .38 * (1 - index / 8);
        ctx.fillStyle = accent;
        ctx.fillRect(Math.round(point.x) - 1, Math.round(point.y) - 1, index < 3 ? 3 : 2, index < 3 ? 3 : 2);
      }
      ctx.globalAlpha = 1;

      const courier = pointAt(distance);
      ctx.save();
      ctx.translate(Math.round(courier.x), Math.round(courier.y));
      ctx.rotate(courier.a);
      ctx.translate(-9, -13.5);
      ctx.shadowColor = accent;
      ctx.shadowBlur = separation < 150 ? 7 : 2;
      sprite.forEach((row, y) => Array.from(row).forEach((pixel, x) => {
        const color = pixel === 'B' ? '#654531' : pixel === 'Y' ? '#ffd66b' : pixel === 'P' ? accent : pixel === 'G' ? '#80b966' : '';
        if (!color) return;
        ctx.fillStyle = color;
        ctx.fillRect(x * 3, y * 3, 3, 3);
      }));
      ctx.restore();
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    }

    const onPointer = (event: PointerEvent) => {
      const bounds = frame.getBoundingClientRect();
      if (event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom) pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      else pointer = null;
    };
    const onInventory = (event: Event) => {
      const name = (event as CustomEvent<string>).detail;
      if (name && palette[name]) accent = palette[name];
    };
    const onVisibility = () => { visible = !document.hidden; previous = 0; if (visible && !reduce && !raf) raf = requestAnimationFrame(draw); };
    const observer = new ResizeObserver(resize);
    observer.observe(frame);
    addEventListener('pointermove', onPointer, { passive: true });
    addEventListener('inventory-hover', onInventory);
    document.addEventListener('visibilitychange', onVisibility);
    resize();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', onPointer);
      removeEventListener('inventory-hover', onInventory);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="frame-courier" aria-hidden="true" />;
}
