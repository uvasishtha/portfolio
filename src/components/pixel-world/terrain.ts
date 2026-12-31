export type PixelParticle = { x: number; y: number; homeX: number; homeY: number; vx: number; vy: number; color: string; phase: number };

const block = (ctx: CanvasRenderingContext2D, color: string, x: number, y: number, width: number, height: number, size: number) => {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x / size) * size, Math.round(y / size) * size, Math.ceil(width / size) * size, Math.ceil(height / size) * size);
};

/** Build the island bed as crisp, code-authored tile layers. */
export function drawTerrain(ctx: CanvasRenderingContext2D, width: number, height: number, tile: number) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#8BCCE8';
  ctx.fillRect(0, 0, width, height);
  // Distant sky bands and soft high clouds.
  block(ctx, '#A9DDF0', 0, height * .08, width, height * .17, tile);
  block(ctx, '#9AD8ED', 0, height * .28, width, height * .11, tile);
  block(ctx, '#F8D76E', width * .76, height * .13, tile * 6, tile * 6, tile);
  block(ctx, '#FFFDF5', width * .16, height * .19, tile * 11, tile * 2, tile);
  block(ctx, '#FFFDF5', width * .18, height * .16, tile * 6, tile * 3, tile);
  block(ctx, '#FFFDF5', width * .64, height * .29, tile * 9, tile * 2, tile);
  block(ctx, '#FFFDF5', width * .69, height * .26, tile * 5, tile * 3, tile);

  const centerX = width * .51;
  const topCenter = height * .5;
  const halfWidth = width * .38;
  const bottom = height * .76;
  const column = tile * 2;
  for (let x = centerX - halfWidth; x < centerX + halfWidth; x += column) {
    const norm = (x - centerX) / halfWidth;
    const edgeLift = Math.sqrt(Math.max(0, 1 - norm * norm));
    const ripple = Math.round(Math.sin(x * .045) * tile * 1.4 + Math.sin(x * .021) * tile * 1.8);
    const top = topCenter + (1 - edgeLift) * height * .105 + ripple;
    const soilY = top + height * .075;
    const lowerY = soilY + height * .035;
    block(ctx, '#91C978', x, top, column, bottom - top, tile);
    block(ctx, '#A8D889', x, top, column, tile * 2, tile);
    if (norm < -.25 || norm > .28) block(ctx, '#6DAE68', x, top + tile, column, tile, tile);
    block(ctx, '#C58B5E', x, soilY, column, bottom - soilY, tile);
    block(ctx, '#A66B42', x, lowerY, column, bottom - lowerY, tile);
    if ((Math.round(x / column) % 4) === 0) block(ctx, '#E0A56D', x, soilY + tile * 2, tile, tile, tile);
  }

  // A small island underside with stepped rock strata.
  for (let row = 0; row < 4; row++) {
    const shrink = row * tile * 4;
    const x = centerX - halfWidth + shrink;
    const y = bottom + row * tile * 3;
    const w = halfWidth * 2 - shrink * 2;
    block(ctx, row % 2 ? '#67536D' : '#806145', x, y, w, tile * 3, tile);
    block(ctx, row % 2 ? '#8D5D42' : '#B77950', x + tile * 4, y + tile, Math.max(tile, w - tile * 8), tile, tile);
  }

  // Waterfall and a few bright stone steps.
  block(ctx, '#8BCCE8', centerX + halfWidth * .44, bottom + tile * 4, tile * 4, height * .12, tile);
  block(ctx, '#B8A5E8', centerX + halfWidth * .44, bottom + tile * 7, tile * 4, tile * 2, tile);
  block(ctx, '#FFFDF5', centerX + halfWidth * .44, bottom + tile * 12, tile * 4, tile * 2, tile);
  block(ctx, '#8BCCE8', centerX + halfWidth * .44, bottom + tile * 16, tile * 4, height * .1, tile);
  block(ctx, '#F8D76E', centerX - halfWidth * .75, bottom + tile * 3, tile * 8, tile * 3, tile);
  block(ctx, '#FFFDF5', centerX - halfWidth * .66, bottom + tile * 7, tile * 7, tile * 3, tile);
  block(ctx, '#B8A5E8', centerX - halfWidth * .55, bottom + tile * 11, tile * 7, tile * 3, tile);
}

export function sampleTerrain(ctx: CanvasRenderingContext2D, width: number, height: number, step: number): PixelParticle[] {
  const data = ctx.getImageData(0, 0, width, height).data;
  const particles: PixelParticle[] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 8) continue;
      particles.push({ x, y, homeX: x, homeY: y, vx: 0, vy: 0, color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, phase: ((x * 11 + y * 7) % 113) / 113 });
    }
  }
  return particles;
}
