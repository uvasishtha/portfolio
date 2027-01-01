'use client';

import { useEffect, useRef, useState } from 'react';

const logo = ['10001/10001/10001/10001/10001/10001/11111', '10001/10001/10001/10001/10001/01010/00100'];
const inks = ['#f58baa', '#ffd66b', '#89cfe9', '#bea6eb', '#9acb79'];
const markSeen = () => {
  try { sessionStorage.setItem('starlight-workshop-intro', 'seen'); } catch { /* Private browsing can disable session storage. */ }
};
const hasSeen = () => {
  try { return Boolean(sessionStorage.getItem('starlight-workshop-intro')); } catch { return true; }
};

export function GameIntro() {
  const [visible, setVisible] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || hasSeen()) return;
    const reveal = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(reveal);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      markSeen();
      setVisible(false);
    }, 2700);
    return () => window.clearTimeout(timer);
  }, [visible]);

  useEffect(() => {
    if (!visible || !canvas.current) return;
    const surface = canvas.current;
    const ctx = surface.getContext('2d');
    if (!ctx) return;
    surface.width = 240; surface.height = 116; ctx.imageSmoothingEnabled = false;
    const targets: { x: number; y: number; color: string }[] = [];
    const pattern = logo.map(letter => letter.split('/'));
    pattern.forEach((letter, index) => letter.forEach((row, y) => Array.from(row).forEach((bit, x) => {
      if (bit === '1') targets.push({ x: 53 + index * 59 + x * 8, y: 28 + y * 8, color: inks[(x + y + index * 2) % inks.length] });
    })));
    const origin = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - origin - 260) / 760));
      const ease = 1 - Math.pow(1 - progress, 4);
      ctx.clearRect(0, 0, 240, 116);
      targets.forEach((target, index) => {
        const angle = index * 2.399;
        const startX = 120 + Math.cos(angle) * (72 + (index % 5) * 5);
        const startY = 58 + Math.sin(angle) * (40 + (index % 7) * 3);
        const settle = progress >= 1 ? 0 : Math.sin(now * .012 + index) * (1 - progress) * 3;
        const x = startX + (target.x - startX) * ease + settle;
        const y = startY + (target.y - startY) * ease - settle;
        ctx.globalAlpha = .25 + ease * .75;
        ctx.fillStyle = target.color;
        ctx.fillRect(Math.round(x), Math.round(y), 7, 7);
      });
      ctx.globalAlpha = 1;
      if (progress < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  if (!visible) return null;
  const skip = () => {
    markSeen();
    setVisible(false);
  };

  return <div className="game-intro" role="status" aria-label="Loading Urvi Vasishtha’s Starlight Workshop">
    <div className="intro-sky" aria-hidden="true" />
    <div className="intro-content">
      <span className="intro-kicker">A POCKET-SIZED PLACE TO MAKE THINGS</span>
      <canvas ref={canvas} className="intro-monogram" aria-hidden="true" />
      <h2>Urvi <em>Vasishtha</em></h2>
      <p>STARLIGHT WORKSHOP · DATA SCIENCE @ UC SAN DIEGO</p>
    <div className="intro-progress" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <i key={index} style={{ animationDelay: `${1420 + index * 29}ms` }} />)}</div>
      <span className="intro-loading">WAKING UP THE WORKSHOP</span>
    </div>
    <div className="intro-dissolve" aria-hidden="true">{Array.from({ length: 108 }, (_, index) => <i key={index} style={{ animationDelay: `${2100 + (index % 18) * 14 + Math.floor(index / 18) * 18}ms` }} />)}</div>
    <span className="intro-lamp intro-lamp--one" aria-hidden="true" /><span className="intro-lamp intro-lamp--two" aria-hidden="true" />
    <button className="skip-intro" type="button" onClick={skip}>Skip intro <kbd>↵</kbd></button>
  </div>;
}
