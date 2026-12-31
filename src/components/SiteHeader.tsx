'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BrandMark } from '@/components/BrandMark';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const enabled = useRef(false);
  const audio = useRef<AudioContext | null>(null);

  const tick = () => {
    try {
      const context = audio.current ??= new AudioContext();
      if (context.state === 'suspended') void context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const now = context.currentTime;
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(620, now);
      oscillator.frequency.setValueAtTime(830, now + .035);
      gain.gain.setValueAtTime(.035, now);
      gain.gain.exponentialRampToValueAtTime(.001, now + .085);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + .09);
      oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    } catch { /* Audio is an optional enhancement. */ }
  };

  useEffect(() => {
    let restore = 0;
    try {
      const saved = localStorage.getItem('workshop-sound') === 'on';
      enabled.current = saved;
      restore = requestAnimationFrame(() => setSound(saved));
    } catch { /* Storage may be unavailable. */ }
    const click = (event: MouseEvent) => {
      if (enabled.current && event.target instanceof Element && event.target.closest('a, button')) tick();
    };
    document.addEventListener('click', click);
    return () => {
      cancelAnimationFrame(restore);
      document.removeEventListener('click', click);
      if (audio.current) { void audio.current.close(); audio.current = null; }
    };
  }, []);

  const toggleSound = () => {
    const next = !enabled.current;
    enabled.current = next;
    setSound(next);
    try { localStorage.setItem('workshop-sound', next ? 'on' : 'off'); } catch { /* Optional storage. */ }
  };

  const links = [
    ['Work', '/#work'], ['Experience', '/#experience'], ['Design', '/#design'], ['About', '/#about']
  ];
  return <header className="site-header workshop-header">
    <Link className="brand" href="/" aria-label="Urvi Vasishtha home" onClick={() => setOpen(false)}><BrandMark /><span className="brand-name">Urvi Vasishtha</span></Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="site-navigation" className={`workshop-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
      {links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="nav-contact" href="/#contact" aria-current={pathname === '/contact' ? 'page' : undefined} onClick={() => setOpen(false)}>Contact <span aria-hidden="true">↗</span></Link>
    </nav>
    <button className="sound-toggle" type="button" aria-pressed={sound} onClick={toggleSound} aria-label={sound ? 'Mute interface sounds' : 'Enable interface sounds'}><span aria-hidden="true">{sound ? '♪' : '♩'}</span> Sound {sound ? 'on' : 'off'}</button>
  </header>;
}
