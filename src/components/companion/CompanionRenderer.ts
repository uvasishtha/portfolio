type Pixel = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number };
type Mood = 'curious' | 'friendly' | 'thoughtful' | 'bright' | 'shy' | '';

const W = 480;
const H = 260;
const body = [
  '.......GG.......','......GGGG......','.....GG.GG.......','......HHHH......','....DDDDDDDD....','...DPPPPPPPPD...','..DPPPPPPPPPPD..','.DPPPPPPPPPPPPD.','.DPPPPPPPPPPPPD.','.DPHHPPPPHHPPPD.','.DPPPPPPPPPPPPD.','..DPPPPPPPPPPD..','...DPPPPPPPPD...','....DDDDDODD....','.....DSSSD......','......DDDD......'
];
const colors: Record<string, string> = { D: '#8f4f54', P: '#f58baa', H: '#ffe4e4', G: '#85a95e', O: '#bf7c4b', S: '#654531' };
const starColors = ['#ffd66b', '#f58baa', '#89cfe9', '#bea6eb'];

export class CompanionRenderer {
  private readonly ctx: CanvasRenderingContext2D;
  private frame = 0;
  private lastFrame = 0;
  private time = 0;
  private lastActivity = 0;
  private disposed = false;
  private visible = true;
  private pointer: { x: number; y: number } | null = null;
  private dragging = false;
  private dragOffset = { x: 0, y: 0 };
  private x = 238;
  private y = 135;
  private vx = 0;
  private vy = 0;
  private squash = 0;
  private squashVelocity = 0;
  private mood: Mood = '';
  private stars: Pixel[] = [];
  private nextStar = 1.2;
  private readonly observer: IntersectionObserver;
  private readonly resizeObserver: ResizeObserver;
  private readonly onPointerMove = (event: PointerEvent) => {
    const point = this.toLocal(event);
    this.pointer = point;
    this.lastActivity = this.time;
    if (this.dragging) {
      this.x = Math.max(106, Math.min(374, point.x + this.dragOffset.x));
      this.y = Math.max(88, Math.min(170, point.y + this.dragOffset.y));
      this.vx = this.vy = 0;
    }
  };
  private readonly onPointerDown = (event: PointerEvent) => {
    const point = this.toLocal(event);
    this.lastActivity = this.time;
    if (Math.abs(point.x - this.x) < 55 && Math.abs(point.y - this.y) < 60) {
      this.dragging = true;
      this.dragOffset = { x: this.x - point.x, y: this.y - point.y };
      this.canvas.setPointerCapture(event.pointerId);
    } else {
      this.addStar(point.x, point.y);
    }
  };
  private readonly onPointerUp = (event: PointerEvent) => {
    if (!this.dragging) return;
    this.dragging = false;
    this.squashVelocity = -5.4;
    this.lastActivity = this.time;
    if (this.canvas.hasPointerCapture(event.pointerId)) this.canvas.releasePointerCapture(event.pointerId);
  };
  private readonly onLeave = () => { if (!this.dragging) this.pointer = null; };
  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this.lastActivity = this.time;
    if (!this.reducedMotion) this.squashVelocity = -5.4;
    this.addStar(this.x + 50, this.y - 12);
    this.draw(0);
  };
  private readonly onInventory = (event: Event) => {
    const label = (event as CustomEvent<string>).detail;
    this.mood = label === 'About' ? 'friendly' : label === 'Experience' ? 'thoughtful' : label === 'Engineering' ? 'curious' : label === 'Design' ? 'bright' : label === 'Contact' || label === 'Résumé' ? 'shy' : '';
    this.lastActivity = this.time;
  };
  private readonly onVisibility = () => { this.visible = !document.hidden; };

  constructor(private readonly canvas: HTMLCanvasElement, private readonly reducedMotion: boolean) {
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Canvas 2D is unavailable');
    this.ctx = ctx;
    this.observer = new IntersectionObserver(([entry]) => { this.visible = entry.isIntersecting && !document.hidden; });
    this.resizeObserver = new ResizeObserver(() => this.draw(0));
    this.resizeObserver.observe(canvas);
    this.observer.observe(canvas);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('pointercancel', this.onPointerUp);
    canvas.addEventListener('pointerleave', this.onLeave);
    canvas.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('inventory-hover', this.onInventory);
    document.addEventListener('visibilitychange', this.onVisibility);
    this.draw(0);
    this.frame = requestAnimationFrame(this.tick);
  }

  private toLocal(event: PointerEvent) {
    const rect = this.canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * W / rect.width, y: (event.clientY - rect.top) * H / rect.height };
  }

  private pixel(x: number, y: number, color: string, size = 5) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(Math.round(x), Math.round(y), size, size);
  }

  private addStar(x = 125 + Math.random() * 230, y = 100 + Math.random() * 38, fromVisitor = true) {
    const color = starColors[Math.floor(Math.random() * starColors.length)];
    this.stars.push({ x, y, vx: 0, vy: 0, life: 3, color, size: 5 });
    this.mood = 'curious';
    if (fromVisitor) this.lastActivity = this.time;
  }

  private tick = (now: number) => {
    if (this.disposed) return;
    if (this.visible) {
      const delta = this.lastFrame ? Math.min((now - this.lastFrame) / 1000, .035) : 0;
      this.time += delta;
      this.update(delta);
      this.draw(delta);
    }
    this.lastFrame = now;
    this.frame = requestAnimationFrame(this.tick);
  };

  private update(delta: number) {
    if (!this.reducedMotion && !this.dragging) {
      let targetX = 238 + Math.sin(this.time * .35) * 34;
      let targetY = 135 + Math.sin(this.time * 1.4) * 2;
      const liveStar = this.stars.find(star => star.life > 0);
      if (liveStar && !this.pointer) { targetX = liveStar.x; targetY = liveStar.y + 29; }
      if (this.pointer && Math.abs(this.pointer.x - this.x) > 48) targetX = Math.max(105, Math.min(375, this.pointer.x));
      const asleep = this.time - this.lastActivity > 13;
      if (asleep) { targetX = this.x; targetY = 145; }
      this.vx += (targetX - this.x) * 12 * delta;
      this.vy += (targetY - this.y) * 12 * delta;
      this.vx *= Math.exp(-5 * delta);
      this.vy *= Math.exp(-5 * delta);
      this.x += this.vx * delta;
      this.y += this.vy * delta;
    }
    this.squashVelocity += (-this.squash * 42 - this.squashVelocity * 8) * delta;
    this.squash += this.squashVelocity * delta;
    for (const star of this.stars) {
      const dx = this.x - star.x;
      const dy = this.y - star.y;
      if (!this.pointer && Math.hypot(dx, dy) < 28) { star.life = 0; this.squashVelocity = -4.5; }
      star.life -= delta * .24;
    }
    this.stars = this.stars.filter(star => star.life > 0);
    if (this.time > this.nextStar && this.time - this.lastActivity < 13) {
      this.addStar(undefined, undefined, false);
      this.nextStar = this.time + 4.5;
    }
    if (this.time - this.lastActivity > 13) this.mood = '';
  }

  private drawCharacter() {
    const asleep = this.time - this.lastActivity > 13;
    const bob = this.reducedMotion || asleep || this.dragging ? 0 : Math.sin(this.time * 4) * 2;
    const scaleX = 1 + Math.max(-.24, Math.min(.24, this.squash));
    const scaleY = 1 - Math.max(-.24, Math.min(.24, this.squash));
    this.ctx.save();
    this.ctx.translate(this.x, this.y + bob);
    this.ctx.scale(scaleX, scaleY);
    this.ctx.translate(-40, -40);
    // Little plum-shaped courier, with a leaf cap and a mail pouch: intentionally asymmetrical.
    body.forEach((row, y) => [...row].forEach((pixel, x) => { if (colors[pixel]) this.pixel(x * 5, y * 5, colors[pixel], 5); }));
    const gazeX = this.pointer ? Math.max(-1, Math.min(1, (this.pointer.x - this.x) / 110)) : 0;
    const gazeY = this.pointer ? Math.max(-1, Math.min(1, (this.pointer.y - this.y) / 100)) : 0;
    if (asleep) {
      this.ctx.fillStyle = '#654531';
      this.ctx.fillRect(22, 48, 8, 2);
      this.ctx.fillRect(48, 48, 8, 2);
      this.pixel(35, 61, '#8f4f54', 5);
    } else {
      this.pixel(24 + Math.round(gazeX), 47 + Math.round(gazeY), '#654531', 5);
      this.pixel(48 + Math.round(gazeX), 47 + Math.round(gazeY), '#654531', 5);
      if (this.mood === 'friendly' || this.mood === 'bright') {
        this.pixel(34, 58, '#fff4dd', 5);
        this.pixel(39, 63, '#8f4f54', 5);
      } else if (this.mood === 'shy') {
        this.pixel(20, 57, '#ffd5df', 5);
        this.pixel(52, 57, '#ffd5df', 5);
      }
    }
    // The pouch has a single bright pixel that changes with the hovered inventory slot.
    const charm = this.mood === 'bright' ? '#ffd66b' : this.mood === 'curious' ? '#89cfe9' : this.mood === 'thoughtful' ? '#bea6eb' : '#fff4dd';
    this.pixel(42, 68, charm, 4);
    this.ctx.restore();
    this.ctx.fillStyle = 'rgba(71,81,56,.12)';
    this.ctx.fillRect(Math.round(this.x - 31), Math.round(this.y + 48), 63, 5);
    if (asleep) {
      this.ctx.fillStyle = '#9f8abf';
      this.ctx.font = '16px VT323, monospace';
      this.ctx.fillText('z', this.x + 38, this.y - 35);
      this.ctx.font = '12px VT323, monospace';
      this.ctx.fillText('z', this.x + 50, this.y - 47);
    }
  }

  private drawStar(star: Pixel) {
    const pulse = this.reducedMotion ? 0 : Math.sin(this.time * 7 + star.x) * 1;
    const x = Math.round(star.x);
    const y = Math.round(star.y + pulse);
    this.pixel(x + 5, y, star.color, 5);
    this.pixel(x, y + 5, star.color, 5);
    this.pixel(x + 10, y + 5, star.color, 5);
    this.pixel(x + 5, y + 10, star.color, 5);
    this.pixel(x + 5, y + 5, '#fff4dd', 5);
  }

  private draw(delta: number) {
    this.canvas.width = W;
    this.canvas.height = H;
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.fillStyle = '#fff4dd';
    this.ctx.fillRect(0, 0, W, H);
    // Two hand-coded, quiet contour paths help the companion feel grounded in its own little room.
    this.ctx.strokeStyle = 'rgba(101, 69, 49, .09)';
    this.ctx.lineWidth = 1;
    for (let line = 0; line < 6; line++) {
      this.ctx.beginPath();
      for (let x = 16; x < W - 16; x += 8) {
        const y = 40 + line * 28 + Math.sin(x * .023 + line * .8) * (8 + line * 2);
        if (x === 16) this.ctx.moveTo(x, Math.round(y)); else this.ctx.lineTo(x, Math.round(y));
      }
      this.ctx.stroke();
    }
    this.ctx.fillStyle = 'rgba(181,124,77,.08)';
    for (let index = 0; index < 22; index++) this.ctx.fillRect(22 + (index * 71) % 430, 19 + (index % 3) * 7, 2, 2);
    for (const star of this.stars) this.drawStar(star);
    this.drawCharacter();
    this.ctx.fillStyle = '#8a705c';
    this.ctx.font = '12px VT323, monospace';
    this.ctx.fillText(this.dragging ? 'easy does it' : 'hi there', 18, H - 15);
    this.ctx.fillText('made of little pixels', W - 130, H - 15);
    void delta;
  }

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.resizeObserver.disconnect();
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerUp);
    this.canvas.removeEventListener('pointerleave', this.onLeave);
    this.canvas.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('inventory-hover', this.onInventory);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
}
