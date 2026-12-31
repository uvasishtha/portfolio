const sprites = {
  profile: [
    '................','......GG........','.....GGGG.......','....PPPPPP......','...PPPPPPPP.....','..PPPPPPPPPP....','.PPPPPPPPPPPP...','.PPPKPPPPKPPP...','.PPPKPPPPKPPP...','.PPPPPPPPPPPP...','..PPPPPPPPPP....','...PPPPPPPP.....','....PPPPPP......','.....BBBB.......','....BB..BB......','................'
  ],
  journal: [
    '................','..BBBBBBBBBBB...','..BYYYYYYYYYB...','..BY........B...','..BYYYYYYYYYB...','..BY........B...','..BYYYYYYYYYB...','..BY........B...','..BYYYYYYYYYB...','..BY........B...','..BYYYYYYYYYB...','..BY........B...','..BBBBBBBBBBB...','...BB...........','................','................'
  ],
  toolbox: [
    '................','.....BBBBB......','....BYYYYYB.....','...BBBBBBBBB....','...B........B...','..BB.G..G..BB...','..B.GG..GG..B...','..B..........B..','..BBBBBBBBBBBB..','..B..BBBBBB..B..','..B..B....B..B..','..B..BBBBBB..B..','...BBBBBBBBBB...','................','................','................'
  ],
  sketchbook: [
    '................','...BBBBBBBB.....','..BYYYYYYYYB....','..BY......YB....','..BY..BBBBYB....','..BY..B..BYB....','..BY..BBBBYB....','..BY......YB....','..BY..PP..YB....','..BY..PP..YB....','..BY......YB....','..BYYYYYYYYB....','...BBBBBBBB.....','......BB........','................','................'
  ],
  letter: [
    '................','................','..BBBBBBBBBBBB..','..BHHHHHHHHHHB..','..BCHHHHHHHHCB..','..BCCHHHHHHCCB..','..BFCCHHHCCFFB..','..BFFCCHCCFFFB..','..BFFFCCFFFFFB..','..BFFFP.PPFFFB..','..BFFPPPPPFFFB..','..BFFFFPFFFFFB..','..BBBBBBBBBBBB..','................','................','................'
  ],
  document: [
    '................','....BBBBBBBB....','....BHHHHHHB....','....BPPPPPPB....','....BHHHHHHB....','....BHHHYYHB....','....BHHHHHHB....','....BHHYYHHB....','....BHHHHHHB....','....BHHHYYHB....','....BHHHHHHB....','....BHHHHHHB....','....BBBBBBBB....','......BB........','................','................'
  ]
} as const;

const colors: Record<string, string> = { B: '#654531', H: '#fff4dd', F: '#e2ae72', C: '#b77b4f', P: '#f58baa', G: '#9acb79', Y: '#ffd66b' };

export function PixelSprite({ name, size = 28 }: { name: keyof typeof sprites; size?: number }) {
  const sprite = sprites[name];
  return <svg viewBox="0 0 16 16" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
    {sprite.map((row, y) => Array.from(row).map((pixel, x) => {
      if (!colors[pixel]) return null;
      return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[pixel]} />;
    }))}
  </svg>;
}
