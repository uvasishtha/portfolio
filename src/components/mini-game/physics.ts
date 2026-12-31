export type FallingStar = { x: number; y: number; speed: number; color: string; size: number };

export class StarCollectorPhysics {
  width = 640;
  height = 360;
  playerX = 320;
  stars: FallingStar[] = [];
  score = 0;
  elapsed = 0;
  private spawnIn = .3;
  private seed = 41;

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.playerX = Math.min(Math.max(this.playerX, 30), width - 30);
  }

  reset() {
    this.playerX = this.width / 2;
    this.stars = [];
    this.score = 0;
    this.elapsed = 0;
    this.spawnIn = .25;
  }

  private random() {
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }

  update(delta: number, direction: -1 | 0 | 1) {
    this.elapsed += delta;
    this.playerX = Math.max(26, Math.min(this.width - 26, this.playerX + direction * 250 * delta));
    this.spawnIn -= delta;
    if (this.spawnIn <= 0) {
      const colors = ['#F28DA8', '#F8D76E', '#91C978', '#8BCCE8', '#B8A5E8'];
      this.stars.push({ x: 22 + this.random() * (this.width - 44), y: -20, speed: 75 + this.random() * 60, color: colors[Math.floor(this.random() * colors.length)], size: 5 + Math.floor(this.random() * 3) });
      this.spawnIn = .52 + this.random() * .42;
    }
    this.stars = this.stars.filter(star => {
      star.y += star.speed * delta;
      const caught = Math.abs(star.x - this.playerX) < 21 && Math.abs(star.y - (this.height - 42)) < 23;
      if (caught) this.score++;
      return !caught && star.y < this.height + 18;
    });
  }
}
