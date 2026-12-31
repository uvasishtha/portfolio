export type SpritePalette = Record<string, string>;

export function drawSprite(ctx: CanvasRenderingContext2D, matrix: readonly string[], x: number, y: number, scale: number, palette: SpritePalette) {
  for (let row = 0; row < matrix.length; row++) {
    const pixels = matrix[row];
    for (let col = 0; col < pixels.length; col++) {
      const key = pixels[col];
      if (key !== '.' && palette[key]) {
        ctx.fillStyle = palette[key];
        ctx.fillRect(Math.round(x + col * scale), Math.round(y + row * scale), scale, scale);
      }
    }
  }
}

export const starSprite = [
  '...y...', '...y...', '...y...', 'yyyyyyy', '.yyyyy.', '..yyy..', '.y.y.y.', 'y...y..'
] as const;

export const treeSprite = [
  '...ggg...', '..ggggg..', '.ggGgggg.', 'ggggggggg', 'ggggggggg', '.ggggggg.', '..ggggg..', '...bbb...', '...bbb...', '...bbb...'
] as const;

export const playerSprite = [
  '...yyy....', '..yyyyy...', '.yywwwyy..', '.ywwwwwwy.', '..wwwww...', '..ppppp...', '.ppPpppp..', '.ppppppp..', '..ppppp...', '.pp.p.pp..', '.pp.p.pp..', '.dd...dd..'
] as const;

export const cloudSprite = [
  '..ww....', '.wwww...', 'wwwwwwww', 'wwwwwwww', '.wwwwww.'
] as const;

export const palette = {
  player: { y: '#F8D76E', w: '#FFFDF5', p: '#F28DA8', P: '#D66F91', d: '#67536D' },
  tree: { g: '#91C978', G: '#5D9C60', b: '#8D5D42' },
  star: { y: '#F8D76E' },
  cloud: { w: '#FFFDF5' }
} satisfies Record<string, SpritePalette>;
