type Pixel = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number };
type Mood = 'curious' | 'friendly' | 'thoughtful' | 'bright' | 'shy' | '';

const W = 480;
const H = 260;
const body = [
  '.......GG.......','......GGGG......','.....GG.GG.......','......HHHH......','....DDDDDDDD....','...DPPPPPPPPD...','..DPPPPPPPPPPD..','.DPPPPPPPPPPPPD.','.DPPPPPPPPPPPPD.','.DPHHPPPPHHPPPD.','.DPPPPPPPPPPPPD.','..DPPPPPPPPPPD..','...DPPPPPPPPD...','....DDDDDODD....','.....DSSSD......','......DDDD......'
];
const colors: Record<string, string> = { D: '#8f4f54', P: '#f58baa', H: '#ffe4e4', G: '#85a95e', O: '#bf7c4b', S: '#654531' };
const starColors = ['#ffd66b', '#f58baa', '#89cfe9', '#bea6eb'];
const rooms = [
  { wall: '#fff4dd', trim: '#b77b4f', wood: '#e2ae72', sky: '#89cfe9', lightSky: '#acd9e7', meadow: '#9acb79', floor: '#e9d8b8', glow: 'rgba(255, 245, 218, .24)' },
  { wall: '#edf1df', trim: '#78966f', wood: '#a9c17c', sky: '#b9a8eb', lightSky: '#d8c8f0', meadow: '#99c985', floor: '#d8e2bd', glow: 'rgba(255, 245, 218, .24)' },
  { wall: '#55516f', trim: '#766392', wood: '#a28bc1', sky: '#6b72ac', lightSky: '#8a90c2', meadow: '#708e83', floor: '#77708d', glow: 'rgba(255, 220, 145, .25)' }
];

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
  private y = 146;
  private vx = 0;
  private vy = 0;
  private squash = 0;
  private squashVelocity = 0;
  private mood: Mood = '';
  private night = false;
  private palette = 0;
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
  private readonly onControl = (event: Event) => {
    const action = (event as CustomEvent<'night' | 'palette' | 'reset'>).detail;
    this.lastActivity = this.time;
    if (action === 'night') this.night = !this.night;
    if (action === 'palette') this.palette = (this.palette + 1) % rooms.length;
    if (action === 'reset') {
      this.night = false;
      this.palette = 0;
      this.x = 238; this.y = 146; this.vx = 0; this.vy = 0;
      this.squash = 0; this.squashVelocity = 0; this.mood = '';
      this.stars = [];
    }
    this.draw(0);
  };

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
    window.addEventListener('workshop-control', this.onControl);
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

  private drawRoom() {
    const ctx = this.ctx;
    const colors = rooms[this.palette];
    const wall = this.night ? '#484461' : colors.wall;
    const trim = this.night ? '#9d82ac' : colors.trim;
    const wood = this.night ? '#725f84' : colors.wood;
    const sky = this.night ? '#343c67' : colors.sky;
    const lightSky = this.night ? '#535c89' : colors.lightSky;
    const meadow = this.night ? '#5d7d79' : colors.meadow;
    const floor = this.night ? '#393b5d' : colors.floor;
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, W, H);
    const wallLight = ctx.createLinearGradient(0, 0, W, H);
    wallLight.addColorStop(0, this.night ? 'rgba(145, 133, 183, .14)' : 'rgba(255,255,255,.18)');
    wallLight.addColorStop(.65, 'rgba(255,255,255,0)');
    wallLight.addColorStop(1, 'rgba(101,69,49,.045)');
    ctx.fillStyle = wallLight;
    ctx.fillRect(0, 0, W, 192);

    // A window with a tiny pixel-cloud puts the sprite in a place, not on a blank canvas.
    ctx.fillStyle = trim;
    ctx.fillRect(43, 48, 95, 78);
    ctx.fillStyle = wood;
    ctx.fillRect(48, 53, 85, 68);
    ctx.fillStyle = sky;
    ctx.fillRect(54, 59, 73, 55);
    ctx.fillStyle = lightSky;
    ctx.fillRect(59, 64, 63, 44);
    ctx.fillStyle = '#fff9ea';
    ctx.fillRect(70, 73, 17, 5);
    ctx.fillRect(76, 68, 13, 5);
    ctx.fillStyle = meadow;
    ctx.fillRect(54, 99, 73, 15);
    ctx.fillRect(54, 94, 18, 5);
    ctx.fillRect(101, 94, 26, 5);
    ctx.fillStyle = trim;
    ctx.fillRect(88, 59, 5, 55);
    ctx.fillRect(54, 84, 73, 5);

    // The shelf keeps three tiny, authored workshop objects in view.
    ctx.fillStyle = 'rgba(101,69,49,.09)';
    ctx.fillRect(333, 108, 105, 7);
    ctx.fillStyle = trim;
    ctx.fillRect(329, 103, 110, 8);
    ctx.fillStyle = wood;
    ctx.fillRect(334, 103, 100, 3);
    // Folded paper stack.
    ctx.fillStyle = '#654531';
    ctx.fillRect(344, 83, 22, 20);
    ctx.fillStyle = '#fff9ea';
    ctx.fillRect(347, 81, 16, 19);
    ctx.fillStyle = '#bea6eb';
    ctx.fillRect(350, 85, 10, 3);
    ctx.fillStyle = '#f58baa';
    ctx.fillRect(350, 91, 8, 2);
    // An inky blue book with a butter-yellow page edge.
    ctx.fillStyle = '#654531';
    ctx.fillRect(374, 80, 19, 23);
    ctx.fillStyle = '#89cfe9';
    ctx.fillRect(376, 80, 14, 20);
    ctx.fillStyle = '#fff4dd';
    ctx.fillRect(380, 84, 7, 2);
    // A sprout in a strawberry-pink pot.
    ctx.fillStyle = '#f58baa';
    ctx.fillRect(403, 93, 19, 10);
    ctx.fillRect(406, 90, 13, 3);
    ctx.fillStyle = '#654531';
    ctx.fillRect(403, 100, 19, 3);
    ctx.fillStyle = '#80b966';
    ctx.fillRect(410, 83, 5, 10);
    ctx.fillRect(405, 84, 5, 5);
    ctx.fillRect(415, 80, 5, 6);

    // Warm floorboards are only a few quiet pixel lines under the courier.
    const floorLight = ctx.createLinearGradient(0, 192, 0, H);
    floorLight.addColorStop(0, this.night ? '#4b4969' : '#efe0c0');
    floorLight.addColorStop(1, floor);
    ctx.fillStyle = floorLight;
    ctx.fillRect(0, 192, W, 68);
    ctx.fillStyle = trim;
    ctx.fillRect(0, 190, W, 3);
    ctx.fillStyle = wood;
    ctx.fillRect(0, 193, W, 2);
    ctx.fillStyle = this.night ? 'rgba(15,14,33,.12)' : 'rgba(101,69,49,.09)';
    for (let y = 205; y < H; y += 18) {
      ctx.fillRect(0, y, W, 1);
      ctx.fillRect((y * 13) % 92, y + 1, 2, 2);
    }
    ctx.fillStyle = this.night ? 'rgba(211,194,255,.12)' : 'rgba(183,123,79,.10)';
    ctx.fillRect(162, 222, 14, 2);
    ctx.fillRect(311, 240, 10, 2);
    if (this.night) {
      ctx.fillStyle = '#fff1ad';
      [[72, 72], [112, 68], [119, 91], [79, 104]].forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));
    }
  }

  private drawCursorLight() {
    const ctx = this.ctx;
    const x = this.pointer?.x ?? this.x - 34;
    const y = this.pointer?.y ?? 86;
    const light = ctx.createRadialGradient(x, y, 0, x, y, 150);
    light.addColorStop(0, rooms[this.palette].glow);
    light.addColorStop(1, 'rgba(255,244,221,0)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, W, H);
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
      let targetY = 146 + Math.sin(this.time * 1.4) * 2;
      const liveStar = this.stars.find(star => star.life > 0);
      if (liveStar && !this.pointer) { targetX = liveStar.x; targetY = liveStar.y + 29; }
      if (this.pointer && Math.abs(this.pointer.x - this.x) > 48) targetX = Math.max(105, Math.min(375, this.pointer.x));
      const asleep = this.time - this.lastActivity > 13;
      if (asleep) { targetX = this.x; targetY = 153; }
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
      if (!this.pointer && star.size > 2 && Math.hypot(dx, dy) < 28) {
        star.life = 0;
        this.squashVelocity = -4.5;
        if (!this.reducedMotion) {
          for (let index = 0; index < 7; index++) {
            const angle = index * Math.PI * 2 / 7;
            this.stars.push({ x: this.x, y: this.y - 8, vx: Math.cos(angle) * 34, vy: Math.sin(angle) * 34 - 12, life: .62, color: star.color, size: 2 });
          }
        }
      }
      if (star.size === 2) {
        star.x += star.vx * delta;
        star.y += star.vy * delta;
        star.vy += 58 * delta;
        star.life -= delta * 1.5;
      } else {
        star.life -= delta * .24;
      }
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
    this.ctx.scale(scaleX * 1.2, scaleY * 1.2);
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
    // The tiny mail pouch has a clasp that changes with the hovered inventory slot.
    this.ctx.fillStyle = '#654531';
    this.ctx.fillRect(10, 58, 15, 12);
    this.ctx.fillStyle = '#b77b4f';
    this.ctx.fillRect(12, 59, 11, 9);
    const charm = this.mood === 'bright' ? '#ffd66b' : this.mood === 'curious' ? '#89cfe9' : this.mood === 'thoughtful' ? '#bea6eb' : '#fff4dd';
    this.pixel(17, 61, charm, 4);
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
    if (star.size === 2) {
      this.pixel(star.x, star.y, star.color, 2);
      return;
    }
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
    this.drawRoom();
    this.drawCursorLight();
    for (const star of this.stars) this.drawStar(star);
    this.drawCharacter();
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
    window.removeEventListener('workshop-control', this.onControl);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
}
