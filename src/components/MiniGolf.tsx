'use client';

import { useEffect, useRef, useState } from 'react';

type Ball = { x: number; y: number };
const start = { x: 48, y: 112 };
const hole = { x: 302, y: 70 };
const obstacles = [{ x: 142, y: 55, w: 22, h: 62 }];

function simulate(ball: Ball, angle: number, power: number) {
  let { x, y } = ball;
  let vx = Math.cos(angle * Math.PI / 180) * power / 12;
  let vy = -Math.sin(angle * Math.PI / 180) * power / 12;
  const path: Ball[] = [];
  let sunk = false;
  for (let i = 0; i < 400; i++) {
    const oldX = x, oldY = y;
    x += vx; y += vy;
    if (x < 15 || x > 345) { x = Math.max(15, Math.min(345, x)); vx *= -.78; }
    if (y < 20 || y > 150) { y = Math.max(20, Math.min(150, y)); vy *= -.78; }
    for (const o of obstacles) {
      if (x > o.x-3 && x < o.x+o.w+3 && y > o.y-3 && y < o.y+o.h+3) {
        if (oldX <= o.x-3 || oldX >= o.x+o.w+3) { x = oldX; vx *= -.78; }
        else { y = oldY; vy *= -.78; }
      }
    }
    if (Math.hypot(x-hole.x, y-hole.y) < 8 && Math.hypot(vx,vy) < 3.8) { x=hole.x; y=hole.y; sunk=true; path.push({x,y}); break; }
    path.push({x,y}); vx *= .984; vy *= .984;
    if (Math.hypot(vx,vy) < .13) break;
  }
  return { path, sunk };
}

export function MiniGolf() {
  const [ball, setBall] = useState<Ball>(start);
  const [angle, setAngle] = useState(15);
  const [power, setPower] = useState(65);
  const [strokes, setStrokes] = useState(0);
  const [moving, setMoving] = useState(false);
  const [won, setWon] = useState(false);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const reset = () => {
    cancelAnimationFrame(frame.current); setBall(start); setStrokes(0); setMoving(false); setWon(false); setAngle(15); setPower(65);
  };
  const putt = () => {
    if (moving || won) return;
    const result = simulate(ball, angle, power);
    setStrokes(n => n+1);
    const finish = () => { setBall(result.path[result.path.length-1] ?? ball); setMoving(false); setWon(result.sunk); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    setMoving(true);
    const origin = performance.now();
    const animate = (now: number) => {
      const index = Math.floor((now-origin)/16);
      if (index >= result.path.length) { finish(); return; }
      setBall(result.path[index]); frame.current = requestAnimationFrame(animate);
    };
    frame.current = requestAnimationFrame(animate);
  };
  return <div className="golf-game">
    <svg viewBox="0 0 360 170" role="img" aria-label={`Mini golf course. Ball at ${Math.round(ball.x)}, ${Math.round(ball.y)}. Hole on the right.`} shapeRendering="crispEdges">
      <path fill="#a66b42" d="M0 0h360v170H0z"/><path fill="#79ba65" d="M5 5h350v155H5z"/>
      {Array.from({length:8},(_,i)=><path key={i} fill={i%2?'#8ac578':'#79ba65'} d={`M${7+i*43} 8h43v148h-43z`}/>)}
      {Array.from({length:70},(_,i)=><path key={i} fill="#5e9c55" d={`M${10+(i*47)%338} ${12+(i*31)%139}h3v2h-3z`}/>)}
      <path fill="#65432d" d="M139 52h28v68h-28z"/><path fill="#55966b" d="M142 55h22v62h-22z"/>
      <path fill="#a6cd83" d="M145 56h16v5h-16z M145 67h16v4h-16z M145 78h16v4h-16z M145 89h16v4h-16z"/>
      <ellipse cx={hole.x} cy={hole.y} rx="8" ry="5" fill="#493c35"/>
      <path fill="#fff1d2" d="M301 35h3v35h-3z"/><path fill="#f26d85" d="M304 35h17v5h-5v5h-12z"/>
      {!moving && !won && <line x1={ball.x} y1={ball.y} x2={ball.x+Math.cos(angle*Math.PI/180)*25} y2={ball.y-Math.sin(angle*Math.PI/180)*25} stroke="#fff1d2" strokeWidth="2" strokeDasharray="3 3"/>}
      <circle cx={ball.x} cy={ball.y} r="4" fill="#fff9e9" stroke="#65432d" strokeWidth="1"/>
    </svg>
    <div className="golf-controls">
      <label>Aim <b>{angle}°</b><input type="range" min="-180" max="180" value={angle} disabled={moving || won} onChange={e=>setAngle(Number(e.target.value))}/></label>
      <label>Power <b>{power}%</b><input type="range" min="15" max="100" value={power} disabled={moving || won} onChange={e=>setPower(Number(e.target.value))}/></label>
      <button className="primary-action" type="button" disabled={moving || won} onClick={putt}>Putt</button>
      <button className="secondary-action" type="button" onClick={reset}>Replay</button>
      <span role="status">{won ? 'Holed out! ' : ''}{strokes} strokes</span>
    </div>
  </div>;
}
