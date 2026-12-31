'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { drawSprite, palette, playerSprite, starSprite } from '@/components/pixel-world/sprites';
import { StarCollectorPhysics } from './physics';

export function StarCollector() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<StarCollectorPhysics | null>(null);
  const directionRef = useRef<-1 | 0 | 1>(0);
  const rafRef = useRef(0);
  const loopRef = useRef<(now: number) => void>(() => undefined);
  const lastRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const paint = useCallback((now: number) => {
    const canvas = canvasRef.current;
    const game = gameRef.current;
    if (!canvas || !game) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      game.resize(width, height);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#FFF9EB'; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#E7DDF8'; ctx.fillRect(0, height * .73, width, height * .27);
    ctx.fillStyle = '#91C978'; ctx.fillRect(0, height * .73, width, 8);
    ctx.fillStyle = '#FFFDF5';
    for (let cloud = 0; cloud < 4; cloud++) {
      const x = (cloud * width * .33 + now * .008) % (width + 70) - 70;
      ctx.fillRect(x, 46 + (cloud % 2) * 32, 40, 12); ctx.fillRect(x + 9, 37 + (cloud % 2) * 32, 22, 12);
    }
    const unit = Math.max(2, Math.round(Math.min(width, height) / 105));
    for (const star of game.stars) drawSprite(ctx, starSprite, star.x, star.y, unit * .8, { y: star.color });
    drawSprite(ctx, playerSprite, game.playerX - unit * 5, height - unit * 16, unit, palette.player);
    ctx.fillStyle = '#67536D'; ctx.font = '18px VT323, monospace'; ctx.fillText(`STARS ${String(game.score).padStart(2, '0')}`, 16, 26);
  }, []);

  const loop = useCallback((now: number) => {
    const game = gameRef.current;
    if (!game) return;
    const delta = lastRef.current ? Math.min((now - lastRef.current) / 1000, .035) : 0;
    lastRef.current = now;
    game.update(delta, directionRef.current);
    paint(now);
    setScore(current => current === game.score ? current : game.score);
    if (game.elapsed >= 20) {
      setPlaying(false); setFinished(true); directionRef.current = 0; return;
    }
    rafRef.current = requestAnimationFrame(loopRef.current);
  }, [paint]);

  const start = () => {
    if (!gameRef.current) gameRef.current = new StarCollectorPhysics();
    gameRef.current.reset();
    setScore(0); setFinished(false); setPlaying(true); lastRef.current = 0;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!gameRef.current) gameRef.current = new StarCollectorPhysics();
    loopRef.current = loop;
    paint(0);
    return () => cancelAnimationFrame(rafRef.current);
  }, [loop, paint]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') { event.preventDefault(); directionRef.current = -1; }
    if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') { event.preventDefault(); directionRef.current = 1; }
    if (event.key === ' ' && !playing) { event.preventDefault(); start(); }
  };

  return <div className="star-game">
    <div className="game-screen" onKeyDown={onKeyDown} onKeyUp={event => { if (event.key.startsWith('Arrow') || event.key.toLowerCase() === 'a' || event.key.toLowerCase() === 'd') directionRef.current = 0; }} tabIndex={0} role="group" aria-label="Star Collector. Use the left and right arrow keys or A and D to move and collect falling stars.">
      <canvas ref={canvasRef} className="game-canvas" aria-hidden="true" />
      {!playing && <div className="game-overlay"><span className="game-overlay-title">{finished ? `Nice catch — ${score} stars!` : 'A tiny star detour?'}</span><button className="game-start" type="button" onClick={start}>{finished ? 'Play again' : 'Start Star Collector'} <span aria-hidden="true">↗</span></button></div>}
    </div>
    <div className="game-controls">
      <p>20 seconds · arrow keys or A / D · tap the little buttons on mobile</p>
      <div className="touch-controls" aria-label="Touch movement controls">
        <button type="button" aria-label="Move left" disabled={!playing} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); directionRef.current = -1; }} onPointerUp={() => { directionRef.current = 0; }} onPointerCancel={() => { directionRef.current = 0; }}>←</button>
        <button type="button" aria-label="Move right" disabled={!playing} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); directionRef.current = 1; }} onPointerUp={() => { directionRef.current = 0; }} onPointerCancel={() => { directionRef.current = 0; }}>→</button>
        <span className="game-score" aria-live="polite">Stars collected: {score}</span>
      </div>
      {playing && <button className="game-restart" type="button" onClick={start}>Restart</button>}
    </div>
  </div>;
}
