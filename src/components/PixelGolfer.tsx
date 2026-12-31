const ink = '#654531';
const hair = '#49352f';
const hairLight = '#795445';
const skin = '#c48665';
const skinLight = '#e0a17d';
const skinShade = '#a96d51';
const pink = '#f26d85';
const pinkShade = '#d95c76';
const green = '#79ba65';
const greenLight = '#a2d77d';
const cream = '#fff1d2';

const pixels = [
  { x: 9, y: 2, w: 7, h: 1, color: hair },
  { x: 8, y: 3, w: 9, h: 2, color: hair },
  { x: 10, y: 3, w: 2, h: 1, color: hairLight },
  { x: 14, y: 4, w: 2, h: 1, color: hairLight },
  { x: 8, y: 5, w: 2, h: 4, color: hair },
  { x: 15, y: 5, w: 2, h: 4, color: hair },
  { x: 7, y: 5, w: 1, h: 3, color: hair },
  { x: 6, y: 7, w: 2, h: 2, color: hair },
  { x: 7, y: 9, w: 2, h: 2, color: hair },
  { x: 8, y: 11, w: 1, h: 1, color: hair },
  { x: 10, y: 5, w: 5, h: 5, color: skin },
  { x: 9, y: 7, w: 1, h: 1, color: skinShade },
  { x: 15, y: 7, w: 1, h: 1, color: skinShade },
  { x: 10, y: 5, w: 2, h: 1, color: hair },
  { x: 13, y: 5, w: 2, h: 1, color: hair },
  { x: 10, y: 6, w: 1, h: 1, color: skinLight },
  { x: 13, y: 6, w: 1, h: 1, color: skinLight },
  { x: 11, y: 7, w: 1, h: 1, color: ink },
  { x: 14, y: 7, w: 1, h: 1, color: ink },
  { x: 12, y: 8, w: 1, h: 1, color: skinShade },
  { x: 11, y: 9, w: 1, h: 1, color: '#df947d' },
  { x: 14, y: 9, w: 1, h: 1, color: '#df947d' },
  { x: 12, y: 9, w: 2, h: 1, color: '#7e4b42' },
  { x: 11, y: 10, w: 3, h: 1, color: skin },
  { x: 9, y: 11, w: 8, h: 5, color: pink },
  { x: 7, y: 11, w: 2, h: 2, color: pink },
  { x: 17, y: 11, w: 2, h: 2, color: pink },
  { x: 7, y: 13, w: 2, h: 1, color: skin },
  { x: 7, y: 13, w: 1, h: 1, color: skinLight },
  { x: 15, y: 13, w: 3, h: 1, color: skin },
  { x: 15, y: 13, w: 1, h: 1, color: skinLight },
  { x: 11, y: 11, w: 3, h: 1, color: '#ffb4b9' },
  { x: 10, y: 14, w: 3, h: 1, color: '#fa8ba0' },
  { x: 14, y: 14, w: 2, h: 1, color: pinkShade },
  { x: 12, y: 12, w: 1, h: 1, color: cream },
  { x: 10, y: 16, w: 7, h: 2, color: green },
  { x: 10, y: 16, w: 2, h: 1, color: greenLight },
  { x: 13, y: 16, w: 1, h: 2, color: '#639d55' },
  { x: 11, y: 18, w: 2, h: 3, color: skin },
  { x: 11, y: 19, w: 1, h: 1, color: skinLight },
  { x: 15, y: 18, w: 2, h: 3, color: skin },
  { x: 15, y: 19, w: 1, h: 1, color: skinLight },
  { x: 10, y: 21, w: 3, h: 1, color: ink },
  { x: 15, y: 21, w: 3, h: 1, color: ink },
  { x: 18, y: 13, w: 1, h: 1, color: ink },
  { x: 19, y: 14, w: 1, h: 1, color: ink },
  { x: 20, y: 15, w: 1, h: 1, color: ink },
  { x: 21, y: 16, w: 1, h: 1, color: ink },
  { x: 22, y: 17, w: 1, h: 1, color: '#d5e5e2' },
  { x: 20, y: 17, w: 3, h: 1, color: '#8a9b9d' },
  { x: 21, y: 17, w: 1, h: 1, color: '#aebfba' },
];

export function PixelGolfer() {
  return <svg viewBox="0 0 24 24" width="120" height="120" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
    {pixels.map(({ x, y, w, h, color }, index) => <rect key={index} x={x} y={y} width={w} height={h} fill={color} />)}
  </svg>;
}
