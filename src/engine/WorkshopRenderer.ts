type Particle = { homeX: number; homeY: number; x: number; y: number; vx: number; vy: number; color: string };
type Point = { x: number; y: number };

/** Samples the authored scene into spring-backed pixels and adds cursor interaction. */
export class WorkshopRenderer {
  private frame = 0;
  private last = 0;
  private time = 0;
  private visible = true;
  private disposed = false;
  private reducedMotion = false;
  private pointer: Point | null = null;
  private particles: Particle[] = [];
  private hasDisplacement = false;
  private logicalWidth = 0;
  private logicalHeight = 0;
  private step = 3;
  private readonly context: CanvasRenderingContext2D;
  private readonly staticLayer = document.createElement('canvas');
  private readonly staticContext = this.staticLayer.getContext('2d');
  private readonly observer: IntersectionObserver;
  private readonly resizeObserver: ResizeObserver;
  private readonly image = new Image();
  private readonly sampleCanvas = document.createElement('canvas');
  private readonly sampleContext = this.sampleCanvas.getContext('2d', { willReadFrequently: true });
  private readonly onVisibility = () => { this.visible = !document.hidden; };
  private readonly onPointerMove = (event: PointerEvent) => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (this.reducedMotion) this.draw(0);
  };
  private readonly onPointerLeave = () => {
    this.pointer = null;
    if (this.reducedMotion) this.draw(0);
  };
  private readonly onPointerDown = (event: PointerEvent) => {
    const rect = this.canvas.getBoundingClientRect();
    this.burst({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  constructor(private readonly canvas: HTMLCanvasElement, imageSrc: string, reducedMotion: boolean) {
    const context = canvas.getContext('2d', { alpha: true });
    if (!context || !this.sampleContext || !this.staticContext) throw new Error('Canvas 2D is unavailable');
    this.context = context;
    this.reducedMotion = reducedMotion;
    this.observer = new IntersectionObserver(([entry]) => { this.visible = entry.isIntersecting && !document.hidden; });
    this.resizeObserver = new ResizeObserver(() => this.sample());
    this.observer.observe(canvas);
    this.resizeObserver.observe(canvas);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerleave', this.onPointerLeave);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    document.addEventListener('visibilitychange', this.onVisibility);
    this.image.onload = () => { if (!this.disposed) this.sample(); };
    this.image.src = imageSrc;
  }

  private sample() {
    if (!this.image.complete || !this.image.naturalWidth || this.disposed) return;
    const width = Math.round(this.canvas.clientWidth);
    if (!width) return;
    this.logicalWidth = Math.min(720, Math.max(320, Math.round(width * 0.7)));
    this.logicalHeight = Math.round(this.logicalWidth * this.image.naturalHeight / this.image.naturalWidth);
    this.step = this.logicalWidth > 500 ? 3 : 2;
    const source = this.sampleCanvas;
    source.width = this.logicalWidth;
    source.height = this.logicalHeight;
    this.sampleContext!.imageSmoothingEnabled = true;
    this.sampleContext!.drawImage(this.image, 0, 0, this.logicalWidth, this.logicalHeight);
    const data = this.sampleContext!.getImageData(0, 0, this.logicalWidth, this.logicalHeight).data;
    const particles: Particle[] = [];
    for (let y = 0; y < this.logicalHeight; y += this.step) {
      for (let x = 0; x < this.logicalWidth; x += this.step) {
        const index = (y * this.logicalWidth + x) * 4;
        if (data[index + 3] < 16) continue;
        const color = `rgb(${data[index]}, ${data[index + 1]}, ${data[index + 2]})`;
        particles.push({ homeX: x, homeY: y, x, y, vx: 0, vy: 0, color });
      }
    }
    this.particles = particles;
    this.staticLayer.width = this.logicalWidth;
    this.staticLayer.height = this.logicalHeight;
    this.staticContext!.imageSmoothingEnabled = false;
    for (const particle of particles) {
      this.staticContext!.fillStyle = particle.color;
      this.staticContext!.fillRect(particle.homeX, particle.homeY, this.step, this.step);
    }
    this.hasDisplacement = false;
    this.draw(0);
    if (!this.reducedMotion && !this.frame) this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    if (this.disposed) return;
    if (this.visible) {
      const delta = this.last ? Math.min((now - this.last) / 1000, 0.035) : 0;
      this.time += delta;
      this.draw(delta);
    }
    this.last = now;
    this.frame = requestAnimationFrame(this.tick);
  };

  private burst(origin: Point) {
    if (!this.particles.length || this.reducedMotion) return;
    const sx = this.canvas.clientWidth / this.logicalWidth;
    const sy = this.canvas.clientHeight / this.logicalHeight;
    const centerX = origin.x / sx;
    const centerY = origin.y / sy;
    const radius = Math.min(this.logicalWidth * 0.26, 150 / sx);
    for (let index = 0; index < this.particles.length; index++) {
      const p = this.particles[index];
      const dx = p.x - centerX;
      const dy = p.y - centerY;
      const distance = Math.hypot(dx, dy);
      if (distance >= radius) continue;
      const falloff = (1 - distance / radius) ** 1.4;
      const angle = distance > 0.001 ? Math.atan2(dy, dx) : index * 2.399;
      const impulse = 840 * falloff;
      p.vx += Math.cos(angle) * impulse;
      p.vy += Math.sin(angle) * impulse;
    }
    this.hasDisplacement = true;
  }

  /** Used by the button's keyboard activation, centered on the artwork. */
  triggerFromKeyboard() { this.burst({ x: this.canvas.clientWidth / 2, y: this.canvas.clientHeight / 2 }); }

  private draw(delta: number) {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    if (!width || !height || !this.particles.length) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (this.canvas.width !== Math.round(width * dpr) || this.canvas.height !== Math.round(height * dpr)) {
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
    }
    this.context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!this.pointer && !this.hasDisplacement) {
      this.context.imageSmoothingEnabled = false;
      this.context.drawImage(this.staticLayer, 0, 0, width, height);
      if (!this.reducedMotion) this.drawButterfly(width, height);
      return;
    }
    this.context.clearRect(0, 0, width, height);
    const scaleX = width / this.logicalWidth;
    const scaleY = height / this.logicalHeight;
    const cellWidth = this.step * scaleX + 0.3;
    const cellHeight = this.step * scaleY + 0.3;
    const radius = Math.min(width * 0.16, 118);
    const radiusSquared = radius * radius;
    let moving = false;
    for (const p of this.particles) {
      let px = p.x * scaleX;
      let py = p.y * scaleY;
      if (!this.reducedMotion) {
        if (this.pointer && delta > 0) {
          const dx = px - this.pointer.x;
          const dy = py - this.pointer.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared < radiusSquared && distanceSquared > 1) {
            const distance = Math.sqrt(distanceSquared);
            const force = (1 - distance / radius) ** 2 * 900 * delta;
            p.vx += (dx / distance) * force / scaleX;
            p.vy += (dy / distance) * force / scaleY;
          }
        }
        p.vx += (p.homeX - p.x) * 28 * delta;
        p.vy += (p.homeY - p.y) * 28 * delta;
        const drag = Math.exp(-7.5 * delta);
        p.vx *= drag;
        p.vy *= drag;
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        if (Math.abs(p.x - p.homeX) > 0.12 || Math.abs(p.y - p.homeY) > 0.12 || Math.abs(p.vx) > 0.4 || Math.abs(p.vy) > 0.4) moving = true;
        px = p.x * scaleX;
        py = p.y * scaleY;
      }
      this.context.fillStyle = p.color;
      this.context.fillRect(px, py, cellWidth, cellHeight);
    }
    this.hasDisplacement = moving;
    if (!this.reducedMotion) this.drawButterfly(width, height);
  }

  private drawButterfly(width: number, height: number) {
    // A single tiny visitor traces an easy loop over the view beyond the desk.
    const x = width * (0.73 + Math.sin(this.time * 0.42) * 0.075);
    const y = height * (0.28 + Math.sin(this.time * 0.69) * 0.045);
    const unit = Math.max(2, Math.round(width / 280));
    const flap = Math.sin(this.time * 12) > 0 ? 1 : 0.4;
    this.context.globalAlpha = flap;
    this.context.fillStyle = '#F26D85';
    this.context.fillRect(Math.round(x - unit * 3), Math.round(y - unit), unit * 2, unit * 2);
    this.context.fillRect(Math.round(x + unit), Math.round(y - unit), unit * 2, unit * 2);
    this.context.fillStyle = '#65432D';
    this.context.fillRect(Math.round(x - unit / 2), Math.round(y - unit), unit, unit * 3);
    this.context.globalAlpha = 1;
  }

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.resizeObserver.disconnect();
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
}
