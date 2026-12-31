import { cloudSprite, drawSprite, palette, playerSprite, starSprite, treeSprite } from './sprites';
import { drawTerrain, sampleTerrain, type PixelParticle } from './terrain';

type BurstPixel = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number };

export class PixelWorldRenderer {
  private frame = 0;
  private last = 0;
  private time = 0;
  private disposed = false;
  private visible = true;
  private hasDisplacement = false;
  private pointer: { x: number; y: number } | null = null;
  private particles: PixelParticle[] = [];
  private burstPixels: BurstPixel[] = [];
  private logicalWidth = 0;
  private logicalHeight = 0;
  private step = 4;
  private seed = 7;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly cache = document.createElement('canvas');
  private readonly cacheCtx = this.cache.getContext('2d');
  private readonly terrainCanvas = document.createElement('canvas');
  private readonly terrainCtx = this.terrainCanvas.getContext('2d', { willReadFrequently: true });
  private readonly observer: IntersectionObserver;
  private readonly resizeObserver: ResizeObserver;
  private readonly onVisibility = () => { this.visible = !document.hidden; };
  private readonly onMove = (event: PointerEvent) => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  private readonly onLeave = () => { this.pointer = null; };
  private readonly onDown = (event: PointerEvent) => {
    if (this.reducedMotion) return;
    const rect = this.canvas.getBoundingClientRect();
    this.burst({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };
  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!this.reducedMotion) this.burst({ x: this.canvas.clientWidth / 2, y: this.canvas.clientHeight * .55 });
    }
  };

  constructor(private readonly canvas: HTMLCanvasElement, private readonly reducedMotion: boolean) {
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx || !this.cacheCtx || !this.terrainCtx) throw new Error('Canvas 2D is unavailable');
    this.ctx = ctx;
    this.observer = new IntersectionObserver(([entry]) => { this.visible = entry.isIntersecting && !document.hidden; });
    this.resizeObserver = new ResizeObserver(() => this.rebuild());
    this.observer.observe(canvas);
    this.resizeObserver.observe(canvas);
    canvas.addEventListener('pointermove', this.onMove);
    canvas.addEventListener('pointerleave', this.onLeave);
    canvas.addEventListener('pointerdown', this.onDown);
    canvas.addEventListener('keydown', this.onKeyDown);
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  private rebuild() {
    const cssWidth = Math.round(this.canvas.clientWidth);
    const cssHeight = Math.round(this.canvas.clientHeight);
    if (!cssWidth || !cssHeight || this.disposed) return;
    this.logicalWidth = Math.max(240, Math.min(720, Math.round(cssWidth * 1.25)));
    this.logicalHeight = Math.max(220, Math.min(600, Math.round(cssHeight * 1.25)));
    this.step = Math.max(3, Math.round(this.logicalWidth / 150));
    this.terrainCanvas.width = this.logicalWidth;
    this.terrainCanvas.height = this.logicalHeight;
    drawTerrain(this.terrainCtx!, this.logicalWidth, this.logicalHeight, this.step);
    this.particles = sampleTerrain(this.terrainCtx!, this.logicalWidth, this.logicalHeight, this.step);
    this.cache.width = this.logicalWidth;
    this.cache.height = this.logicalHeight;
    this.cacheCtx!.imageSmoothingEnabled = false;
    this.cacheCtx!.drawImage(this.terrainCanvas, 0, 0);
    this.hasDisplacement = false;
    this.draw(0);
    if (!this.reducedMotion && !this.frame) this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    if (this.disposed) return;
    if (this.visible) {
      const delta = this.last ? Math.min((now - this.last) / 1000, .035) : 0;
      this.time += delta;
      this.draw(delta);
    }
    this.last = now;
    this.frame = requestAnimationFrame(this.tick);
  };

  private burst(point: { x: number; y: number }) {
    const sx = this.canvas.clientWidth / this.logicalWidth;
    const sy = this.canvas.clientHeight / this.logicalHeight;
    const x = point.x / sx;
    const y = point.y / sy;
    const radius = Math.min(this.logicalWidth * .2, 100 / sx);
    for (let index = 0; index < this.particles.length; index++) {
      const particle = this.particles[index];
      const dx = particle.x - x;
      const dy = particle.y - y;
      const distance = Math.hypot(dx, dy);
      if (distance > radius) continue;
      const angle = distance > .1 ? Math.atan2(dy, dx) : index * 2.399;
      const strength = 760 * (1 - distance / radius) ** 1.5;
      particle.vx += Math.cos(angle) * strength;
      particle.vy += Math.sin(angle) * strength;
    }
    const sparkColors = ['#F28DA8', '#F8D76E', '#91C978', '#8BCCE8', '#B8A5E8'];
    for (let index = 0; index < 18; index++) {
      const angle = (index / 18) * Math.PI * 2;
      const speed = 38 + (index % 4) * 16;
      this.burstPixels.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: .48 + (index % 3) * .08, color: sparkColors[index % sparkColors.length], size: this.step * (index % 4 === 0 ? 2 : 1) });
    }
    this.hasDisplacement = true;
  }

  private draw(delta: number) {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    if (!width || !height || !this.particles.length) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (this.canvas.width !== Math.round(width * dpr) || this.canvas.height !== Math.round(height * dpr)) {
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
    }
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sx = width / this.logicalWidth;
    const sy = height / this.logicalHeight;
    if (!this.pointer && !this.hasDisplacement && this.burstPixels.length === 0) {
      this.ctx.imageSmoothingEnabled = false;
      this.ctx.drawImage(this.cache, 0, 0, width, height);
    } else {
      this.ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width * .15, 90);
      let moving = false;
      for (const p of this.particles) {
        if (!this.reducedMotion) {
          if (this.pointer && delta > 0) {
            const dx = this.pointer.x - p.x * sx;
            const dy = this.pointer.y - p.y * sy;
            const distance = Math.hypot(dx, dy);
            if (distance < radius && distance > 1) {
              const force = (1 - distance / radius) ** 2 * 1100 * delta;
              p.vx += (dx / distance) * force / sx;
              p.vy += (dy / distance) * force / sy;
            }
          }
          p.vx += (p.homeX - p.x) * 24 * delta;
          p.vy += (p.homeY - p.y) * 24 * delta;
          const drag = Math.exp(-7 * delta);
          p.vx *= drag; p.vy *= drag;
          p.x += p.vx * delta; p.y += p.vy * delta;
          if (Math.abs(p.x - p.homeX) > .13 || Math.abs(p.y - p.homeY) > .13 || Math.abs(p.vx) > .35 || Math.abs(p.vy) > .35) moving = true;
        }
        this.ctx.fillStyle = p.color;
        this.ctx.fillRect(p.x * sx, p.y * sy, this.step * sx + .2, this.step * sy + .2);
      }
      this.hasDisplacement = moving;
    }

    this.drawSprites(width, height);
    this.drawBurst(width, height, delta);
  }

  private drawSprites(width: number, height: number) {
    const unit = Math.max(2, Math.round(Math.min(width, height) / 120));
    const cloudOffset = (this.time * 13) % (width + unit * 50);
    drawSprite(this.ctx, cloudSprite, cloudOffset - unit * 30, height * .14, unit, palette.cloud);
    drawSprite(this.ctx, cloudSprite, width - cloudOffset * .45, height * .31, unit * .8, palette.cloud);
    this.ctx.globalAlpha = .68 + Math.sin(this.time * 2.2) * .22;
    drawSprite(this.ctx, starSprite, width * .21, height * .31, unit, palette.star);
    drawSprite(this.ctx, starSprite, width * .72, height * .43, unit * .8, palette.star);
    this.ctx.globalAlpha = 1;
    const scale = Math.max(2, Math.round(width / 170));
    const center = width * (.5 + Math.sin(this.time * .7) * .008);
    const glance = this.pointer && this.pointer.x > width * .53 ? scale : 0;
    drawSprite(this.ctx, treeSprite, width * .28, height * .39, scale, palette.tree);
    drawSprite(this.ctx, treeSprite, width * .67, height * .41, scale, palette.tree);
    const bounce = this.reducedMotion ? 0 : Math.sin(this.time * 4.1) * scale;
    drawSprite(this.ctx, playerSprite, center - scale * 5 + glance, height * .42 + bounce, scale, palette.player);
    // Current in the waterfall catches a few square highlights as the water moves.
    if (!this.reducedMotion) {
      const flowY = (this.time * 34) % Math.max(1, height * .19);
      this.ctx.fillStyle = '#FFFDF5';
      this.ctx.fillRect(width * .71, height * .73 + flowY, unit, unit * 2);
      this.ctx.fillStyle = '#8BCCE8';
      this.ctx.fillRect(width * .715, height * .78 + flowY, unit, unit * 3);
    }
  }

  private drawBurst(width: number, height: number, delta: number) {
    const sx = width / this.logicalWidth;
    const sy = height / this.logicalHeight;
    this.burstPixels = this.burstPixels.filter(p => p.life > 0);
    for (const pixel of this.burstPixels) {
      pixel.x += pixel.vx * delta; pixel.y += pixel.vy * delta;
      pixel.vy += 80 * delta;
      pixel.life -= delta;
      this.ctx.globalAlpha = Math.max(0, Math.min(1, pixel.life * 2));
      this.ctx.fillStyle = pixel.color;
      this.ctx.fillRect(pixel.x * sx, pixel.y * sy, pixel.size * sx, pixel.size * sy);
    }
    this.ctx.globalAlpha = 1;
  }

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.resizeObserver.disconnect();
    this.canvas.removeEventListener('pointermove', this.onMove);
    this.canvas.removeEventListener('pointerleave', this.onLeave);
    this.canvas.removeEventListener('pointerdown', this.onDown);
    this.canvas.removeEventListener('keydown', this.onKeyDown);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
}
