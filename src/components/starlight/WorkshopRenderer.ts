import { announceWorkshopSound } from './workshopSound';

export type MoveDirection = 'up' | 'down' | 'left' | 'right';

type Box = { x: number; y: number; w: number; h: number };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; tint: string };
type Prop = { id: string; name: string; x: number; y: number; approach: { x: number; y: number }; bounds: Box; hint: string };
type StarShard = { x: number; y: number; color: string };

const WIDTH = 768;
const HEIGHT = 448;
const TILE = 32;
const colors = {
  pink: '#f58baa', pinkDeep: '#ca6384', green: '#9acb79', greenDeep: '#5c865f',
  blue: '#89cfe9', lavender: '#bea6eb', yellow: '#ffd66b', cream: '#fff4dd',
  ink: '#382c29', wood: '#b77b4f', woodLight: '#e2ae72', woodDark: '#654531'
};

const props: Prop[] = [
  { id: 'shelf', name: 'Notebook shelf', x: 88, y: 204, approach: { x: 164, y: 203 }, bounds: { x: 28, y: 115, w: 122, h: 169 }, hint: 'A little library of work in progress.' },
  { id: 'sketch', name: 'Sketch table', x: 290, y: 151, approach: { x: 287, y: 222 }, bounds: { x: 206, y: 133, w: 164, h: 70 }, hint: 'Loose sketches, color tests, and first ideas.' },
  { id: 'computer', name: 'Pocket computer', x: 557, y: 135, approach: { x: 555, y: 273 }, bounds: { x: 390, y: 131, w: 324, h: 123 }, hint: 'A tiny machine with room for one more idea.' },
  { id: 'plant', name: 'Window sprout', x: 706, y: 281, approach: { x: 650, y: 284 }, bounds: { x: 682, y: 252, w: 42, h: 50 }, hint: 'Growing patiently in the window light.' }
];

const shardAnchors: StarShard[] = [
  { x: 190, y: 335, color: colors.pink },
  { x: 365, y: 229, color: colors.blue },
  { x: 410, y: 328, color: colors.yellow },
  { x: 635, y: 339, color: colors.lavender },
  { x: 318, y: 412, color: colors.green }
];

const spriteFrames: Record<MoveDirection, string[]> = {
  down: ['...BBBB...', '..BPPPPB..', '.BPPPPPPB.', '.BPFFFFPB.', '.BPFKFKPB.', '.BPFFFFPB.', '..BPPPPB..', '..BGGGGB..', '.BGGYGGGB.', '.BGGGGGGB.', '..BGGGGB..', '..BD..DB..', '.BDD..DDB.'],
  up: ['...BBBB...', '..BPPPPB..', '.BPPPPPPB.', '.BPPPPPPB.', '.BPPPPPPB.', '.BPPPPPPB.', '..BPPPPB..', '..BGGGGB..', '.BGGYGGGB.', '.BGGGGGGB.', '..BGGGGB..', '..BD..DB..', '.BDD..DDB.'],
  right: ['...BBBB...', '..BPPPPB..', '.BPPPPPPB.', '.BPFFFFPB.', '.BPFFKFPB.', '.BPFFFFPB.', '..BPPPPB..', '..BGGGGB..', '.BGGYGGGB.', '.BGGGGGGB.', '..BGGGGB..', '..BD..DB..', '.BDD..DDB.'],
  left: ['...BBBB...', '..BPPPPB..', '.BPPPPPPB.', '.BPFFFFPB.', '.BPFKFFPB.', '.BPFFFFPB.', '..BPPPPB..', '..BGGGGB..', '.BGGYGGGB.', '.BGGGGGGB.', '..BGGGGB..', '..BD..DB..', '.BDD..DDB.']
};

export class WorkshopRenderer {
  private readonly ctx: CanvasRenderingContext2D;
  private readonly keys = new Set<MoveDirection>();
  private readonly particles: Particle[] = [];
  private readonly foundShards = new Set<number>();
  private frame = 0;
  private previous = 0;
  private time = 0;
  private width = 1;
  private height = 1;
  private scale = 1;
  private cameraX = 0;
  private cameraY = 0;
  private pointer: { x: number; y: number } | null = null;
  private destination: { x: number; y: number } | null = null;
  private destinationProp: Prop | null = null;
  private destinationShard: number | null = null;
  private currentProp: string | null = null;
  private night = false;
  private lanternEnabled = true;
  private move: MoveDirection = 'down';
  private x = 390;
  private y = 354;
  private vx = 0;
  private vy = 0;
  private walk = 0;
  private lastSpark = 0;
  private disposed = false;
  private readonly reduce: boolean;
  private readonly observer: IntersectionObserver;
  private readonly resizeObserver: ResizeObserver;
  private visible = true;

  private readonly blocks: Box[] = [
    { x: 28, y: 115, w: 122, h: 169 },
    { x: 206, y: 133, w: 164, h: 70 },
    { x: 390, y: 131, w: 324, h: 123 },
    { x: 680, y: 246, w: 48, h: 56 }
  ];
  private readonly floor = this.connectedFloor();
  private readonly shards = this.placeShards();
  private shardRoute: { x: number; y: number }[] = [];

  // Sample the connected floor from the player's starting position. A shard
  // needs extra clearance for its drawing as well as the player's collision box.
  private connectedFloor() {
    const step = 8;
    const origin = { x: this.x, y: this.y };
    const queue = [origin];
    const seen = new Set([origin.x + ',' + origin.y]);
    for (let i = 0; i < queue.length; i++) {
      const point = queue[i];
      for (const [dx, dy] of [[step, 0], [-step, 0], [0, step], [0, -step]]) {
        const next = { x: point.x + dx, y: point.y + dy };
        const key = next.x + ',' + next.y;
        if (seen.has(key) || this.isBlocked(next.x, next.y)) continue;
        seen.add(key);
        queue.push(next);
      }
    }
    return queue;
  }

  private placeShards(): StarShard[] {
    const clear = this.floor.filter(point => !this.isBlocked(point.x, point.y, 25));
    const placed: StarShard[] = [];
    for (const anchor of shardAnchors) {
      const candidates = clear.filter(point => placed.every(shard => Math.hypot(shard.x - point.x, shard.y - point.y) >= 50));
      candidates.sort((a, b) => Math.hypot(a.x - anchor.x, a.y - anchor.y) - Math.hypot(b.x - anchor.x, b.y - anchor.y));
      if (candidates[0]) placed.push({ ...candidates[0], color: anchor.color });
    }
    return placed;
  }

  private clearLine(a: { x: number; y: number }, b: { x: number; y: number }) {
    const steps = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 4);
    for (let i = 1; i <= steps; i++) {
      if (this.isBlocked(a.x + (b.x - a.x) * i / steps, a.y + (b.y - a.y) * i / steps)) return false;
    }
    return true;
  }

  private routeToShard(target: StarShard) {
    const here = { x: this.x, y: this.y };
    if (this.clearLine(here, target)) return [target];
    const nodes = new Map(this.floor.map(point => [point.x + ',' + point.y, point]));
    const start = [...this.floor]
      .sort((a, b) => Math.hypot(a.x - here.x, a.y - here.y) - Math.hypot(b.x - here.x, b.y - here.y))
      .find(point => this.clearLine(here, point));
    if (!start) return [];
    const keyOf = (point: { x: number; y: number }) => point.x + ',' + point.y;
    const parents = new Map<string, string | null>([[keyOf(start), null]]);
    const queue = [start];
    for (let i = 0; i < queue.length && !parents.has(keyOf(target)); i++) {
      const point = queue[i];
      for (const [dx, dy] of [[8, 0], [-8, 0], [0, 8], [0, -8]]) {
        const key = (point.x + dx) + ',' + (point.y + dy);
        const next = nodes.get(key);
        if (!next || parents.has(key)) continue;
        parents.set(key, keyOf(point));
        queue.push(next);
      }
    }
    if (!parents.has(keyOf(target))) return [];
    const path: { x: number; y: number }[] = [];
    for (let key: string | null = keyOf(target); key; key = parents.get(key) ?? null) {
      const point = nodes.get(key);
      if (point) path.unshift(point);
    }
    const route: { x: number; y: number }[] = [];
    let from = here;
    for (let i = 0; i < path.length;) {
      let end = i;
      while (end + 1 < path.length && this.clearLine(from, path[end + 1])) end++;
      route.push(path[end]);
      from = path[end];
      i = end + 1;
    }
    return route;
  }

  private readonly onKeyDown = (event: KeyboardEvent) => {
    const key = event.key.toLowerCase();
    const bodyShortcut = document.activeElement === document.body && ['w', 'a', 's', 'd', 'e', 'r'].includes(key);
    if (document.activeElement !== this.canvas && !bodyShortcut) return;
    if (event.target instanceof HTMLElement && event.target.closest('a,button,input,textarea,select')) return;
    if (key === 'r') { event.preventDefault(); this.reset(); return; }
    if (key === 'e') { event.preventDefault(); this.interact(); return; }
    const map: Record<string, MoveDirection> = { w: 'up', arrowup: 'up', s: 'down', arrowdown: 'down', a: 'left', arrowleft: 'left', d: 'right', arrowright: 'right' };
    const direction = map[key];
    if (!direction) return;
    event.preventDefault();
    this.keys.add(direction);
    this.destination = null;
    this.destinationProp = null;
    this.destinationShard = null;
    this.shardRoute = [];
  };
  private readonly onKeyUp = (event: KeyboardEvent) => {
    const map: Record<string, MoveDirection> = { w: 'up', arrowup: 'up', s: 'down', arrowdown: 'down', a: 'left', arrowleft: 'left', d: 'right', arrowright: 'right' };
    const direction = map[event.key.toLowerCase()];
    if (direction) this.keys.delete(direction);
  };
  private readonly onBlur = () => { this.keys.clear(); };
  private readonly onReset = () => this.reset();

  constructor(private readonly canvas: HTMLCanvasElement, private readonly announce: (message: string) => void, private readonly onShardCount: (count: number) => void, reduceMotion: boolean) {
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Canvas 2D is unavailable');
    this.ctx = context;
    this.reduce = reduceMotion;
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.observer = new IntersectionObserver(([entry]) => { this.visible = entry.isIntersecting && !document.hidden; });
    this.observer.observe(canvas);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerleave', this.onPointerLeave);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    window.addEventListener('workshop-reset', this.onReset);
    document.addEventListener('visibilitychange', this.onBlur);
    this.resize();
    this.frame = requestAnimationFrame(this.tick);
  }

  private resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.scale = Math.max(this.width / WIDTH, this.height / HEIGHT);
    this.cameraX = this.clampCamera(this.x - this.width / this.scale / 2);
    const visibleHeight = Math.min(HEIGHT, this.height / this.scale);
    this.cameraY = this.clampCameraY(this.cameraY);
    if (this.y > this.cameraY + visibleHeight - 32) this.cameraY = this.clampCameraY(this.y - visibleHeight + 32);
    if (this.y < this.cameraY + 32) this.cameraY = this.clampCameraY(this.y - 32);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
    this.draw();
  }

  setNight(night: boolean) { this.night = night; this.draw(); }
  setLantern(enabled: boolean) { this.lanternEnabled = enabled; this.draw(); }
  setMovement(direction: MoveDirection, pressed: boolean) {
    if (pressed) { this.keys.add(direction); this.destination = null; this.destinationShard = null; this.destinationProp = null; this.shardRoute = []; }
    else this.keys.delete(direction);
  }
  reset() {
    this.x = 390; this.y = 354; this.vx = 0; this.vy = 0; this.keys.clear(); this.destination = null; this.destinationProp = null;
    this.cameraX = this.clampCamera(this.x - this.width / this.scale / 2);
    this.cameraY = 0;
    this.destinationShard = null;
    this.shardRoute = [];
    this.currentProp = null;
    this.announce('Back at the center of the workshop.');
    this.draw();
  }

  private clampCamera(x: number) {
    const visibleWidth = Math.min(WIDTH, this.width / this.scale);
    return Math.max(0, Math.min(WIDTH - visibleWidth, x));
  }
  private clampCameraY(y: number) {
    const visibleHeight = Math.min(HEIGHT, this.height / this.scale);
    return Math.max(0, Math.min(HEIGHT - visibleHeight, y));
  }
  private localPoint(event: PointerEvent) {
    const rect = this.canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / this.scale + this.cameraX, y: (event.clientY - rect.top) / this.scale + this.cameraY };
  }
  private onPointerMove = (event: PointerEvent) => {
    this.pointer = this.localPoint(event);
    if (event.pointerType !== 'mouse' || this.reduce || this.time - this.lastSpark < .055) return;
    this.lastSpark = this.time;
    this.spawn(this.pointer.x, this.pointer.y, 1);
  };
  private onPointerLeave = () => { this.pointer = null; };
  private onPointerDown = (event: PointerEvent) => {
    this.canvas.focus();
    this.shardRoute = [];
    const point = this.localPoint(event);
    const shard = this.shards.findIndex((item, index) => !this.foundShards.has(index) && Math.hypot(item.x - point.x, item.y - point.y) < 29);
    if (shard >= 0) {
      const route = this.routeToShard(this.shards[shard]);
      this.destination = route.shift() ?? null;
      this.shardRoute = route;
      this.destinationProp = null;
      this.destinationShard = shard;
      this.announce('Walking over to a star shard.');
      this.spawn(point.x, point.y, 5);
      return;
    }
    const prop = props.find(item => point.x >= item.bounds.x && point.x <= item.bounds.x + item.bounds.w && point.y >= item.bounds.y && point.y <= item.bounds.y + item.bounds.h);
    if (prop) {
      this.destination = { ...prop.approach };
      this.destinationProp = prop;
      this.destinationShard = null;
      this.announce(`Walking over to ${prop.name}.`);
    } else {
      this.destination = { x: Math.max(24, Math.min(WIDTH - 24, point.x)), y: Math.max(108, Math.min(HEIGHT - 18, point.y)) };
      this.destinationProp = null;
      this.destinationShard = null;
    }
    this.spawn(point.x, point.y, 7);
  };

  private interact() {
    const nearbyShard = this.shards.map((shard, index) => ({ shard, index, distance: Math.hypot(shard.x - this.x, shard.y - this.y) }))
      .filter(item => !this.foundShards.has(item.index)).sort((a, b) => a.distance - b.distance)[0];
    if (nearbyShard && nearbyShard.distance < 34) {
      this.collectShard(nearbyShard.index);
      return;
    }
    const nearest = props.map(prop => ({ prop, distance: Math.hypot(prop.approach.x - this.x, prop.approach.y - this.y) })).sort((a, b) => a.distance - b.distance)[0];
    if (!nearest || nearest.distance > 68) {
      this.announce('Move closer to a workshop object, then press E.');
      this.spawn(this.x, this.y - 26, 3);
      return;
    }
    announceWorkshopSound('select');
    this.currentProp = nearest.prop.id;
    this.destination = null;
    this.destinationProp = null;
    this.announce(`${nearest.prop.name}: ${nearest.prop.hint}`);
    this.spawn(nearest.prop.x, nearest.prop.y - 16, 12);
  }

  interactNow() { this.interact(); }

  private collectShard(index: number) {
    if (this.foundShards.has(index)) return;
    this.foundShards.add(index);
    announceWorkshopSound(this.foundShards.size === this.shards.length ? 'complete' : 'collect');
    this.destination = null;
    this.destinationProp = null;
    this.destinationShard = null;
    this.shardRoute = [];
    this.onShardCount(this.foundShards.size);
    this.announce(this.foundShards.size === this.shards.length ? 'All five star shards found! The workshop is glowing.' : `Star shard found · ${this.foundShards.size} of ${this.shards.length}.`);
    this.spawn(this.shards[index].x, this.shards[index].y, 14);
  }

  private spawn(x: number, y: number, count: number) {
    if (this.reduce) return;
    const palette = [colors.pink, colors.yellow, colors.blue, colors.lavender, colors.green];
    for (let index = 0; index < count && this.particles.length < 120; index++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 12 + Math.random() * 32;
      this.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 14, life: .42 + Math.random() * .34, tint: palette[Math.floor(Math.random() * palette.length)] });
    }
  }

  private isBlocked(x: number, y: number, radius = 13) {
    if (x < 24 + radius || x > WIDTH - 24 - radius || y < 100 + radius || y > HEIGHT - 20) return true;
    return this.blocks.some(box => x + radius > box.x && x - radius < box.x + box.w && y + radius > box.y && y - radius < box.y + box.h);
  }
  private update(dt: number) {
    let dx = Number(this.keys.has('right')) - Number(this.keys.has('left'));
    let dy = Number(this.keys.has('down')) - Number(this.keys.has('up'));
    if (!dx && !dy && this.destination) {
      const vx = this.destination.x - this.x, vy = this.destination.y - this.y, distance = Math.hypot(vx, vy);
      if (distance < 8) {
        this.destination = this.shardRoute.shift() ?? null;
        if (this.destination) return;
        if (this.destinationProp) { this.currentProp = this.destinationProp.id; this.announce(`${this.destinationProp.name}: ${this.destinationProp.hint}`); this.spawn(this.destinationProp.x, this.destinationProp.y - 18, 9); this.destinationProp = null; }
        if (this.destinationShard !== null) this.collectShard(this.destinationShard);
      } else { dx = vx / distance; dy = vy / distance; }
    }
    const active = Math.hypot(dx, dy) > .01;
    if (active) {
      const length = Math.hypot(dx, dy); dx /= length; dy /= length;
      if (Math.abs(dx) > Math.abs(dy)) this.move = dx < 0 ? 'left' : 'right'; else this.move = dy < 0 ? 'up' : 'down';
    }
    const acceleration = 1 - Math.exp(-dt * 13);
    const maxSpeed = this.destination ? 92 : 82;
    this.vx += (dx * maxSpeed - this.vx) * (active ? acceleration : Math.min(1, dt * 9));
    this.vy += (dy * maxSpeed - this.vy) * (active ? acceleration : Math.min(1, dt * 9));
    if (!active && Math.abs(this.vx) < 1) this.vx = 0;
    if (!active && Math.abs(this.vy) < 1) this.vy = 0;
    const nx = this.x + this.vx * dt;
    if (!this.isBlocked(nx, this.y)) this.x = nx; else this.vx = 0;
    const ny = this.y + this.vy * dt;
    if (!this.isBlocked(this.x, ny)) this.y = ny; else this.vy = 0;
    if (Math.hypot(this.vx, this.vy) > 5) this.walk += dt * 11;
    if (this.destinationProp && Math.hypot(this.destinationProp.approach.x - this.x, this.destinationProp.approach.y - this.y) < 19) {
      const prop = this.destinationProp;
      this.destination = null; this.destinationProp = null; this.currentProp = prop.id;
      announceWorkshopSound('select');
      this.announce(`${prop.name}: ${prop.hint}`);
      this.spawn(prop.x, prop.y - 18, 9);
    }
    if (this.destinationShard !== null && Math.hypot(this.shards[this.destinationShard].x - this.x, this.shards[this.destinationShard].y - this.y) < 17) this.collectShard(this.destinationShard);
    this.cameraX += (this.clampCamera(this.x - this.width / this.scale / 2) - this.cameraX) * Math.min(1, dt * 4);
    const visibleHeight = this.height / this.scale;
    let cameraTargetY = this.cameraY;
    if (this.y > this.cameraY + visibleHeight - 32) cameraTargetY = this.y - visibleHeight + 32;
    if (this.y < this.cameraY + 32) cameraTargetY = this.y - 32;
    this.cameraY += (this.clampCameraY(cameraTargetY) - this.cameraY) * Math.min(1, dt * 4);
    for (const particle of this.particles) { particle.x += particle.vx * dt; particle.y += particle.vy * dt; particle.vy += 38 * dt; particle.life -= dt; }
    for (let index = this.particles.length - 1; index >= 0; index--) if (this.particles[index].life <= 0) this.particles.splice(index, 1);
  }

  private pixel(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, size = 4) { ctx.fillStyle = color; ctx.fillRect(x, y, size, size); }

  private drawFloor(ctx: CanvasRenderingContext2D) {
    const base = this.night ? '#746b87' : '#dab88f';
    const light = this.night ? '#8a7d9a' : '#e8cca7';
    const dark = this.night ? '#5d5877' : '#c99f78';
    ctx.fillStyle = this.night ? '#4b4668' : '#7a6684'; ctx.fillRect(0, 0, WIDTH, HEIGHT);
    const wall = ctx.createLinearGradient(0, 0, 0, 104);
    wall.addColorStop(0, this.night ? '#3e3b61' : '#887aa6'); wall.addColorStop(1, this.night ? '#625b7d' : '#d1a6bb');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, WIDTH, 104);
    for (let y = 0; y < 104; y += 16) { ctx.fillStyle = y % 32 ? 'rgba(255,255,255,.035)' : 'rgba(52,39,70,.09)'; ctx.fillRect(0, y, WIDTH, 2); }
    for (let row = 0, y = 104; y < HEIGHT; row++, y += TILE) {
      const offset = row % 2 ? TILE / 2 : 0;
      for (let x = -TILE + offset; x < WIDTH; x += TILE) {
        ctx.fillStyle = (Math.floor((x - offset) / TILE) + row) % 2 ? base : light;
        ctx.fillRect(x, y, TILE, TILE);
        ctx.fillStyle = dark; ctx.fillRect(x, y + TILE - 2, TILE, 2);
        ctx.fillStyle = 'rgba(255,248,222,.22)'; ctx.fillRect(x + 2, y + 2, TILE - 4, 1);
        if ((row + Math.floor(x / TILE)) % 4 === 0) { ctx.fillStyle = 'rgba(101,69,49,.16)'; ctx.fillRect(x + 9, y + 14, 3, 1); ctx.fillRect(x + 20, y + 23, 2, 1); }
      }
    }
    // Starlight rug: woven checker, piping, and a small floral compass.
    ctx.fillStyle = this.night ? '#554976' : '#9b7cb1'; ctx.fillRect(173, 244, 330, 170);
    ctx.fillStyle = this.night ? '#8b76ad' : '#d59bbc'; ctx.fillRect(181, 252, 314, 154);
    for (let y = 260; y < 399; y += 18) for (let x = 190; x < 487; x += 18) { ctx.fillStyle = ((x + y) / 18) % 2 ? 'rgba(255,245,220,.17)' : 'rgba(78,55,99,.14)'; ctx.fillRect(x, y, 9, 9); }
    ctx.strokeStyle = this.night ? '#d9c3ff' : '#fff0ce'; ctx.lineWidth = 3; ctx.strokeRect(190, 261, 296, 136);
    ctx.fillStyle = colors.yellow; ctx.fillRect(327, 318, 20, 4); ctx.fillRect(335, 310, 4, 20);
    ctx.fillStyle = colors.pink; ctx.fillRect(319, 318, 8, 4); ctx.fillRect(347, 318, 8, 4); ctx.fillRect(335, 302, 4, 8); ctx.fillRect(335, 330, 4, 8);
  }

  private drawWindow(ctx: CanvasRenderingContext2D) {
    const tint = this.currentProp === 'window';
    ctx.fillStyle = 'rgba(51,36,58,.28)'; ctx.fillRect(172, 22, 145, 75);
    ctx.fillStyle = colors.woodDark; ctx.fillRect(164, 14, 151, 81);
    ctx.fillStyle = colors.woodLight; ctx.fillRect(170, 20, 139, 69);
    const sky = ctx.createLinearGradient(0, 20, 0, 88);
    sky.addColorStop(0, this.night ? '#333963' : '#669dc2'); sky.addColorStop(.7, this.night ? '#655c96' : '#a8d9e6'); sky.addColorStop(1, this.night ? '#b18dc8' : '#ffd1a9');
    ctx.fillStyle = sky; ctx.fillRect(177, 27, 125, 55);
    ctx.fillStyle = this.night ? '#fff0b0' : '#fff7d9';
    if (this.night) { ctx.fillRect(270, 35, 12, 12); ctx.fillRect(274, 31, 4, 20); }
    else { ctx.fillRect(191, 39, 23, 7); ctx.fillRect(200, 34, 15, 5); }
    ctx.fillStyle = this.night ? '#53527e' : '#8ac080'; ctx.fillRect(177, 67, 125, 15); ctx.fillRect(177, 61, 34, 6); ctx.fillRect(265, 61, 37, 6);
    ctx.fillStyle = colors.woodLight; ctx.fillRect(237, 27, 6, 55); ctx.fillRect(177, 52, 125, 6);
    // Brass sash fittings and a folded curtain frame the view.
    ctx.fillStyle = '#80553f'; ctx.fillRect(163, 12, 153, 4); ctx.fillRect(164, 89, 151, 5);
    ctx.fillStyle = '#e6b77c'; ctx.fillRect(168, 13, 142, 2); ctx.fillRect(170, 89, 138, 2);
    ctx.fillStyle = '#f6cf83'; ctx.fillRect(234, 55, 3, 5); ctx.fillRect(245, 55, 3, 5);
    ctx.fillStyle = '#b485a9'; ctx.fillRect(170, 21, 7, 62); ctx.fillRect(302, 21, 7, 62);
    ctx.fillStyle = '#e2b1c8'; ctx.fillRect(171, 23, 2, 52); ctx.fillRect(303, 23, 2, 52);
    ctx.fillStyle = '#f3cb79'; ctx.fillRect(169, 64, 9, 3); ctx.fillRect(301, 64, 9, 3);
    if (tint) { ctx.fillStyle = 'rgba(255,226,125,.32)'; ctx.fillRect(177, 27, 125, 55); }
    if (this.night || this.currentProp === 'window') for (let index = 0; index < 12; index++) this.pixel(ctx, 186 + (index * 43) % 109, 32 + (index * 19) % 40, colors.yellow, 2);
  }

  private drawWallDetails(ctx: CanvasRenderingContext2D) {
    // Small framed landscape studies and wall pegs, all aligned to the pixel grid.
    for (const [x, y, variant] of [[30, 24, 0], [77, 32, 1], [343, 21, 2], [396, 33, 0], [636, 20, 1], [684, 29, 2]]) {
      ctx.fillStyle = '#654531'; ctx.fillRect(x, y, 35, 32);
      ctx.fillStyle = '#c28b5e'; ctx.fillRect(x + 2, y + 2, 31, 27);
      ctx.fillStyle = '#f1d29c'; ctx.fillRect(x + 4, y + 4, 27, 2);
      ctx.fillStyle = this.night ? '#615b87' : '#91c9dc'; ctx.fillRect(x + 5, y + 6, 25, 20);
      ctx.fillStyle = '#ffe19a'; ctx.fillRect(x + 19, y + 8, 5, 5);
      ctx.fillStyle = '#729d8b'; ctx.fillRect(x + 5, y + 19, 25, 7);
      ctx.fillRect(x + 7, y + 16, 9, 4); ctx.fillRect(x + 9, y + 14, 5, 3);
      ctx.fillStyle = variant === 1 ? '#d690a3' : '#85b778';
      ctx.fillRect(x + 5, y + 22, 25, 4);
      ctx.fillStyle = '#fff0c5'; ctx.fillRect(x + 3, y + 3, 2, 2);
      ctx.fillStyle = '#80553f'; ctx.fillRect(x + 30, y + 27, 3, 3);
    }
    for (let x = 450; x < 616; x += 22) {
      ctx.fillStyle = '#77513f'; ctx.fillRect(x, 19, 5, 5);
      ctx.fillStyle = '#e4b674'; ctx.fillRect(x + 1, 19, 3, 2);
    }
  }

  private drawShelf(ctx: CanvasRenderingContext2D) {
    const glow = this.currentProp === 'shelf';
    ctx.fillStyle = 'rgba(57,38,47,.22)'; ctx.fillRect(22, 121, 132, 166);
    ctx.fillStyle = colors.woodDark; ctx.fillRect(24, 111, 126, 170);
    ctx.fillStyle = colors.woodLight; ctx.fillRect(29, 116, 116, 6);
    const books = [colors.pink, colors.green, colors.blue, colors.yellow, colors.lavender, '#e7a76d', '#75a38a'];
    for (let row = 0; row < 3; row++) {
      const y = 124 + row * 48;
      ctx.fillStyle = '#4c3850'; ctx.fillRect(31, y, 112, 38);
      for (let index = 0; index < 7; index++) {
        const x = 35 + index * 15, h = 19 + (index * 7 + row * 3) % 13;
        ctx.fillStyle = colors.woodDark; ctx.fillRect(x - 1, y + 36 - h, 12, h + 1);
        ctx.fillStyle = books[(index + row * 2) % books.length]; ctx.fillRect(x, y + 35 - h, 9, h);
        ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x + 2, y + 35 - h, 2, h - 3);
        ctx.fillStyle = colors.cream; ctx.fillRect(x + 2, y + 22, 5, 2);
        ctx.fillStyle = 'rgba(75,44,41,.35)'; ctx.fillRect(x + 7, y + 36 - h, 2, h - 2);
        ctx.fillStyle = '#f1cd91'; ctx.fillRect(x + 1, y + 31, 7, 1);
      }
      ctx.fillStyle = colors.woodLight; ctx.fillRect(28, y + 37, 118, 7);
      ctx.fillStyle = colors.woodDark; ctx.fillRect(28, y + 43, 118, 3);
    }
    if (glow) { ctx.fillStyle = 'rgba(255,230,112,.26)'; ctx.fillRect(28, 117, 120, 161); }
  }

  private drawSketchTable(ctx: CanvasRenderingContext2D) {
    const glow = this.currentProp === 'sketch';
    ctx.fillStyle = 'rgba(58,39,48,.25)'; ctx.fillRect(201, 195, 172, 14);
    ctx.fillStyle = colors.woodDark; ctx.fillRect(204, 147, 168, 12);
    ctx.fillStyle = colors.woodLight; ctx.fillRect(204, 143, 168, 9);
    ctx.fillRect(213, 152, 7, 54); ctx.fillRect(356, 152, 7, 54);
    // Open sketchbook, swatches, and pencil cup.
    ctx.fillStyle = colors.cream; ctx.fillRect(234, 124, 65, 27);
    ctx.fillStyle = colors.woodDark; ctx.fillRect(234, 124, 65, 3); ctx.fillRect(265, 126, 2, 24);
    ctx.fillStyle = colors.pink; ctx.fillRect(242, 132, 16, 3); ctx.fillRect(242, 139, 10, 2);
    ctx.fillStyle = colors.blue; ctx.fillRect(272, 132, 8, 8); ctx.fillStyle = colors.green; ctx.fillRect(284, 132, 8, 8);
    ctx.fillStyle = colors.yellow; ctx.fillRect(310, 127, 13, 19); ctx.fillStyle = colors.woodDark; ctx.fillRect(311, 126, 11, 3);
    ctx.fillStyle = colors.pink; ctx.fillRect(314, 119, 2, 10); ctx.fillStyle = colors.blue; ctx.fillRect(319, 121, 2, 8);
    // Paper edges, binding stitches and pencil tips.
    ctx.fillStyle = '#ac825f'; ctx.fillRect(237, 149, 63, 2); ctx.fillRect(264, 127, 1, 21);
    ctx.fillStyle = '#846b85'; ctx.fillRect(240, 129, 13, 1); ctx.fillRect(274, 143, 17, 1);
    ctx.fillStyle = '#fbe4a9'; ctx.fillRect(314, 117, 2, 3); ctx.fillRect(319, 119, 2, 3);
    ctx.fillStyle = '#aa7955'; ctx.fillRect(216, 157, 3, 44); ctx.fillRect(357, 157, 3, 44);
    if (glow) { ctx.fillStyle = 'rgba(255,235,131,.22)'; ctx.fillRect(232, 121, 94, 30); }
  }

  private drawComputer(ctx: CanvasRenderingContext2D) {
    const glow = this.currentProp === 'computer';
    // Heavy workbench, inlaid top, drawers, and little brass knobs.
    ctx.fillStyle = 'rgba(58,39,48,.28)'; ctx.fillRect(380, 194, 342, 71);
    ctx.fillStyle = colors.woodDark; ctx.fillRect(379, 124, 338, 21);
    ctx.fillStyle = colors.woodLight; ctx.fillRect(385, 121, 327, 16);
    ctx.fillStyle = '#946044'; ctx.fillRect(391, 141, 13, 96); ctx.fillRect(693, 141, 13, 96);
    ctx.fillStyle = '#80543d'; ctx.fillRect(413, 148, 93, 39); ctx.fillRect(515, 148, 105, 39); ctx.fillRect(628, 148, 61, 39);
    ctx.fillStyle = colors.woodLight; ctx.fillRect(421, 155, 77, 24); ctx.fillRect(523, 155, 89, 24); ctx.fillRect(635, 155, 47, 24);
    ctx.fillStyle = colors.yellow; ctx.fillRect(458, 164, 6, 6); ctx.fillRect(560, 164, 6, 6); ctx.fillRect(652, 164, 6, 6);
    // CRT monitor, beveled casing, screen scanlines, and dial.
    ctx.fillStyle = colors.woodDark; ctx.fillRect(489, 43, 103, 79); ctx.fillRect(506, 116, 70, 7); ctx.fillRect(531, 121, 19, 8);
    ctx.fillStyle = '#6d5c78'; ctx.fillRect(495, 49, 91, 64);
    const screen = ctx.createLinearGradient(0, 50, 0, 110);
    screen.addColorStop(0, this.night ? '#273654' : '#83c4ce'); screen.addColorStop(1, this.night ? '#4b4777' : '#b6e5d3');
    ctx.fillStyle = screen; ctx.fillRect(502, 56, 76, 50);
    ctx.fillStyle = this.currentProp === 'computer' ? colors.yellow : '#f5f3cc';
    for (let line = 0; line < 5; line++) { const length = 16 + (line * 11) % 35; ctx.fillRect(510, 64 + line * 7, length, 2); }
    ctx.fillStyle = colors.pink; ctx.fillRect(564, 96, 6, 6); ctx.fillStyle = colors.woodLight; ctx.fillRect(582, 63, 3, 3);
    ctx.fillStyle = colors.yellow; ctx.fillRect(583, 54, 5, 5);
    // Small chart grid and status indicators on the monitor.
    ctx.fillStyle = 'rgba(57,75,90,.25)';
    for (let i = 0; i < 4; i++) ctx.fillRect(508, 66 + i * 9, 64, 1);
    ctx.fillStyle = '#5e978d';
    for (let i = 0; i < 7; i++) {
      const bar = 4 + (i * 7) % 16;
      ctx.fillRect(539 + i * 5, 100 - bar, 3, bar);
    }
    ctx.fillStyle = '#f5d182'; ctx.fillRect(491, 45, 98, 2); ctx.fillRect(585, 74, 3, 20);
    // Keyboard and mouse, with restrained highlight pixels.
    ctx.fillStyle = colors.woodDark; ctx.fillRect(489, 191, 122, 19); ctx.fillStyle = '#f0d9b8'; ctx.fillRect(493, 194, 114, 11);
    for (let index = 0; index < 11; index++) { ctx.fillStyle = index % 3 ? '#96725f' : colors.pink; ctx.fillRect(497 + index * 9, 196, 5, 3); ctx.fillRect(500 + index * 9, 201, 5, 2); }
    ctx.fillStyle = colors.cream; ctx.fillRect(634, 190, 18, 20); ctx.fillStyle = colors.pink; ctx.fillRect(640, 194, 6, 9);
    ctx.fillStyle = colors.woodDark; ctx.fillRect(548, 213, 40, 4); ctx.fillStyle = colors.woodLight; ctx.fillRect(551, 212, 34, 2);
    // Inlaid wood grain, drawer handles, and a desk lamp.
    ctx.fillStyle = '#bd8557'; ctx.fillRect(390, 125, 96, 2); ctx.fillRect(611, 129, 89, 2);
    ctx.fillStyle = '#e8b877'; ctx.fillRect(429, 157, 61, 2); ctx.fillRect(531, 157, 73, 2);
    ctx.fillStyle = '#83543d'; ctx.fillRect(454, 172, 15, 3); ctx.fillRect(556, 172, 15, 3);
    ctx.fillStyle = '#654531'; ctx.fillRect(660, 115, 24, 5); ctx.fillRect(670, 80, 5, 36);
    ctx.fillStyle = '#c38c55'; ctx.fillRect(671, 83, 2, 30);
    ctx.fillStyle = '#80533e'; ctx.fillRect(654, 74, 35, 9); ctx.fillRect(661, 67, 22, 8);
    ctx.fillStyle = '#f6cf80'; ctx.fillRect(658, 75, 27, 5); ctx.fillRect(664, 70, 15, 4);
    if (glow) { ctx.fillStyle = 'rgba(255,229,112,.18)'; ctx.fillRect(498, 54, 85, 58); }
  }

  private drawChair(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = 'rgba(70,47,52,.18)'; ctx.fillRect(519, 302, 74, 32);
    ctx.fillStyle = '#74556e'; ctx.fillRect(530, 276, 52, 43); ctx.fillStyle = '#9d7692'; ctx.fillRect(536, 281, 40, 30);
    ctx.fillStyle = colors.pink; ctx.fillRect(522, 309, 68, 12); ctx.fillStyle = '#664c65'; ctx.fillRect(527, 321, 7, 18); ctx.fillRect(580, 321, 7, 18);
    ctx.fillStyle = colors.woodLight; ctx.fillRect(540, 340, 42, 4); ctx.fillRect(558, 334, 5, 10);
  }

  private drawPlant(ctx: CanvasRenderingContext2D) {
    const bob = this.reduce ? 0 : Math.round(Math.sin(this.time * 1.8) * 1.5);
    ctx.fillStyle = 'rgba(56,42,46,.18)'; ctx.fillRect(681, 292, 50, 6);
    ctx.fillStyle = colors.pink; ctx.fillRect(688, 274 + bob, 38, 19); ctx.fillRect(693, 269 + bob, 28, 5);
    ctx.fillStyle = colors.woodDark; ctx.fillRect(688, 291 + bob, 38, 4);
    ctx.fillStyle = colors.greenDeep; ctx.fillRect(705, 245 + bob, 5, 28); ctx.fillRect(697, 251 + bob, 10, 6); ctx.fillRect(708, 241 + bob, 11, 7); ctx.fillRect(700, 238 + bob, 6, 9);
    ctx.fillStyle = '#b6df94'; ctx.fillRect(698, 252 + bob, 4, 3); ctx.fillRect(712, 243 + bob, 4, 3);
  }

  private drawFurniture(ctx: CanvasRenderingContext2D) {
    const layers = [
      { y: 281, draw: () => this.drawShelf(ctx) },
      { y: 203, draw: () => this.drawSketchTable(ctx) },
      { y: 254, draw: () => this.drawComputer(ctx) },
      { y: 299, draw: () => this.drawPlant(ctx) },
      { y: 345, draw: () => this.drawChair(ctx) }
    ];
    const items = [...layers, { y: this.y, draw: () => this.drawPlayer(ctx) }].sort((a, b) => a.y - b.y);
    for (const item of items) item.draw();
  }

  private drawShards(ctx: CanvasRenderingContext2D) {
    this.shards.forEach((shard, index) => {
      if (this.foundShards.has(index)) return;
      const bob = this.reduce ? 0 : Math.round(Math.sin(this.time * 2.2 + index * 1.4) * 3);
      const x = Math.round(shard.x), y = Math.round(shard.y + bob);
      // A bright, outlined crystal above a visible floor marker.
      ctx.save();
      const glow = ctx.createRadialGradient(x, y, 3, x, y, 29);
      glow.addColorStop(0, 'rgba(255,244,169,.65)');
      glow.addColorStop(1, 'rgba(255,228,125,0)');
      ctx.fillStyle = glow; ctx.fillRect(x - 29, y - 29, 58, 58);
      ctx.fillStyle = '#795645'; ctx.fillRect(x - 15, y + 16, 30, 3);
      ctx.fillStyle = '#ffe59a'; ctx.fillRect(x - 12, y + 15, 24, 2);
      const widths = [4, 8, 12, 16, 20, 24, 24, 20, 16, 12, 8, 4];
      widths.forEach((width, row) => {
        ctx.fillStyle = '#634352'; ctx.fillRect(x - width / 2, y - 13 + row * 2, width, 2);
        if (width > 4) {
          ctx.fillStyle = shard.color; ctx.fillRect(x - width / 2 + 2, y - 13 + row * 2, width - 4, 2);
          ctx.fillStyle = '#fff1bf'; ctx.fillRect(x - width / 2 + 2, y - 13 + row * 2, Math.max(1, Math.floor((width - 4) / 3)), 2);
        }
      });
      ctx.fillStyle = '#fff4dd'; ctx.fillRect(x - 17, y - 8, 3, 2); ctx.fillRect(x + 15, y + 3, 3, 2);
      ctx.restore();
    });
  }

  private drawPlayer(ctx: CanvasRenderingContext2D) {
    const walking = Math.hypot(this.vx, this.vy) > 8;
    const bounce = walking && !this.reduce ? Math.round(Math.sin(this.walk) * 2) : this.reduce ? 0 : Math.round(Math.sin(this.time * 2.5) * 1);
    const step = walking ? Math.round(Math.sin(this.walk) * 2) : 0;
    const rows = spriteFrames[this.move];
    ctx.fillStyle = 'rgba(59,43,56,.24)'; ctx.fillRect(Math.round(this.x - 17), Math.round(this.y + 16), 34, 7);
    ctx.save(); ctx.translate(Math.round(this.x - 20), Math.round(this.y - 48 + bounce));
    rows.forEach((row, py) => Array.from(row).forEach((pixel, px) => {
      const palette: Record<string, string> = { B: '#654531', P: '#db7396', F: '#ffe5ca', K: '#382c29', G: '#79ad71', Y: '#ffd66b', D: '#604961' };
      const color = palette[pixel]; if (!color) return;
      let offset = 0;
      if (py === 11 && px < 5) offset = step;
      if (py === 11 && px > 4) offset = -step;
      if (py === 12 && px < 5) offset = -step;
      if (py === 12 && px > 4) offset = step;
      ctx.fillStyle = color; ctx.fillRect(px * 4, py * 4 + offset, 4, 4);
      if (pixel === 'P' && (py === 1 || py === 2) && px < 6) {
        ctx.fillStyle = '#f4a9c1'; ctx.fillRect(px * 4, py * 4 + offset, 4, 1);
      }
      if (pixel === 'G' && px < 5 && py > 6) {
        ctx.fillStyle = '#a9d48b'; ctx.fillRect(px * 4, py * 4 + offset, 3, 1);
      }
    }));
    ctx.restore();
  }

  private drawParticles(ctx: CanvasRenderingContext2D) {
    for (const particle of this.particles) {
      const alpha = Math.min(1, particle.life / .32);
      ctx.globalAlpha = alpha; ctx.fillStyle = particle.tint;
      ctx.fillRect(Math.round(particle.x), Math.round(particle.y), particle.life > .45 ? 3 : 2, particle.life > .45 ? 3 : 2);
    }
    ctx.globalAlpha = 1;
  }

  private draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.save();
    ctx.scale(this.scale, this.scale);
    ctx.translate(-this.cameraX, -this.cameraY);
    this.drawFloor(ctx);
    this.drawWindow(ctx);
    this.drawWallDetails(ctx);
    for (let index = 0; index < 34; index++) {
      const x = 12 + (index * 67 + Math.sin(this.time * .35 + index) * 7) % (WIDTH - 24);
      const y = 92 + (index * 43) % (HEIGHT - 106) + (this.reduce ? 0 : Math.sin(this.time * .8 + index) * 3);
      ctx.globalAlpha = this.reduce ? .2 : .13 + (Math.sin(this.time * .9 + index * 1.7) + 1) * .11;
      ctx.fillStyle = [colors.pink, colors.yellow, colors.blue, colors.lavender][index % 4];
      ctx.fillRect(Math.round(x), Math.round(y), index % 5 === 0 ? 3 : 2, 2);
    }
    ctx.globalAlpha = 1;
    this.drawFurniture(ctx);
    this.drawShards(ctx);
    if (this.foundShards.size === this.shards.length && this.lanternEnabled) {
      // The completed collection lights the room.
      const lantern = ctx.createRadialGradient(380, 180, 10, 380, 180, 360);
      lantern.addColorStop(0, 'rgba(255,222,119,.32)');
      lantern.addColorStop(1, 'rgba(255,222,119,0)');
      ctx.fillStyle = lantern; ctx.fillRect(0, 0, WIDTH, HEIGHT);
    }
    // Local cursor lantern; it softly pools light over the room and fades into night.
    const lightPoint = this.pointer ?? { x: this.x - 15, y: this.y - 28 };
    const light = ctx.createRadialGradient(lightPoint.x, lightPoint.y, 2, lightPoint.x, lightPoint.y, 170);
    light.addColorStop(0, this.night ? 'rgba(255,222,145,.27)' : 'rgba(255,249,219,.22)');
    light.addColorStop(.55, this.night ? 'rgba(255,215,144,.09)' : 'rgba(255,246,210,.07)');
    light.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = light; ctx.fillRect(this.cameraX, this.cameraY, this.width / this.scale, this.height / this.scale);
    this.drawParticles(ctx);
    ctx.restore();
  }

  private tick = (now: number) => {
    if (this.disposed) return;
    if (this.visible && !document.hidden) {
      const dt = this.previous ? Math.min((now - this.previous) / 1000, .035) : 0;
      this.previous = now; this.time += dt; this.update(dt); this.draw();
    }
    this.frame = requestAnimationFrame(this.tick);
  };

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.resizeObserver.disconnect(); this.observer.disconnect();
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('workshop-reset', this.onReset);
    document.removeEventListener('visibilitychange', this.onBlur);
  }
}
