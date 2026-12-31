'use client';

import { useEffect, useRef, useState } from 'react';
import { WorkshopScene } from './WorkshopScene';

export function WorkshopIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [entering, setEntering] = useState(false);
  useEffect(() => {
    try {
      if (!sessionStorage.getItem('starlight-title-seen')) dialog.current?.showModal();
    } catch { /* The portfolio remains available without storage. */ }
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);
  const close = () => {
    if (timer.current) clearTimeout(timer.current);
    try { sessionStorage.setItem('starlight-title-seen', '1'); } catch { /* Optional storage. */ }
    dialog.current?.close();
    setEntering(false);
  };
  const enter = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { close(); return; }
    setEntering(true);
    timer.current = setTimeout(close, 450);
  };
  return <dialog ref={dialog} className={`title-dialog${entering ? ' is-entering' : ''}`} onCancel={close} aria-labelledby="title-scene-heading">
    <div className="title-scene">
      <WorkshopScene night />
      <div className="title-scene__copy"><span>AN INTERACTIVE PORTFOLIO</span><h2 id="title-scene-heading">Starlight Workshop</h2><p>Urvi Vasishtha</p>
        <div><button type="button" className="primary-action" onClick={enter} disabled={entering} autoFocus>Enter Workshop →</button><button type="button" className="intro-skip" onClick={close}>Skip Intro</button></div>
      </div>
      {entering && <div className="door-transition" aria-hidden="true"><i/><i/></div>}
    </div>
  </dialog>;
}
