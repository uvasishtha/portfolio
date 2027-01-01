/** Original, grid-aligned pixel illustration for the workshop preview. */
const rect = (x: number, y: number, w: number, h: number, fill: string, key?: string) =>
  <rect key={key} x={x} y={y} width={w} height={h} fill={fill} />;

function Pine({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <g transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'}>
    {rect(12, 34, 6, 12, '#80583e')}{rect(13, 36, 2, 9, '#b88250')}
    {[0, 9, 18].map((offset, index) => <g key={offset} transform={'translate(0 ' + offset + ')'}>
      {rect(12 - index * 4, 0, 6 + index * 8, 4, '#396451')}
      {rect(9 - index * 4, 4, 12 + index * 8, 4, '#396451')}
      {rect(6 - index * 4, 8, 18 + index * 8, 5, '#396451')}
      {rect(11 - index * 4, 4, 8 + index * 7, 4, '#68a471')}
      {rect(8 - index * 4, 8, 13 + index * 7, 3, '#83bd80')}
      {rect(12 - index * 4, 8, 3, 2, '#a9d492')}
    </g>)}
  </g>;
}

export function WorkshopIllustration() {
  return <svg className="workshop-illustration" viewBox="0 0 320 170" role="img"
    aria-label="Pixel illustration of a little woodland workshop with a tiled roof, glowing windows, flowers and a pond"
    shapeRendering="crispEdges">
    {rect(0, 0, 320, 170, '#8fc9dd')}
    {rect(0, 34, 320, 32, '#a9d9df')}{rect(0, 54, 320, 34, '#d0e3ce')}
    {rect(245, 12, 19, 19, '#fff0af')}{rect(241, 16, 27, 11, '#fff0af')}
    {rect(247, 12, 12, 3, '#fff8d5')}
    {[[18, 19], [133, 12], [280, 38]].map(([x, y]) => <g key={x}>
      {rect(x, y + 5, 31, 5, '#e5f1df')}{rect(x + 7, y + 1, 15, 5, '#f5f5df')}
      {rect(x + 3, y + 10, 24, 2, '#b2d6d4')}
    </g>)}
    <path d="M0 72H14V65H29V59H48V64H64V70H85V62H102V55H121V60H138V67H163V59H182V53H200V59H220V67H243V60H259V56H281V61H300V69H320V100H0Z" fill="#80ae91"/>
    <path d="M0 82H24V75H45V80H68V73H88V78H114V72H140V80H170V73H195V79H220V71H245V77H269V72H300V79H320V111H0Z" fill="#60977a"/>
    <Pine x={-5} y={49} size={1.15}/><Pine x={28} y={59} size={.92}/>
    <Pine x={273} y={51} size={1.13}/><Pine x={300} y={61} size={.9}/>
    {rect(0, 94, 320, 76, '#83b775')}{rect(0, 94, 320, 4, '#a5ce87')}
    {Array.from({ length: 78 }, (_, i) => {
      const x = (i * 47 + 9) % 318, y = 99 + (i * 29) % 68;
      return <g key={i}>{rect(x, y, 3, 1, i % 2 ? '#669e63' : '#a2ca83')}
        {rect(x + 1, y - 2, 1, 2, '#649961')}</g>;
    })}
    <path d="M151 110H177V121H187V130H199V140H211V153H229V170H132V157H144V145H151V132H159V121H151Z" fill="#d7ae78"/>
    <path d="M157 112H174V124H184V134H194V144H205V157H216V170H142V157H151V145H158V132H165V120H157Z" fill="#edcc95"/>
    {Array.from({ length: 19 }, (_, i) => rect(148 + (i * 17) % 48, 127 + (i * 11) % 42, 3, 1, '#d3a775', 'path' + i))}
    {rect(83, 107, 145, 7, '#527d59')}{rect(94, 67, 123, 44, '#76503c')}
    {rect(99, 69, 113, 39, '#d69a62')}
    {Array.from({ length: 6 }, (_, i) => <g key={i}>
      {rect(99, 73 + i * 6, 113, 2, '#a76d49')}{rect(102 + (i % 2) * 21, 72 + i * 6, 20, 1, '#edb879')}
    </g>)}
    {rect(188, 39, 12, 20, '#76503c')}{rect(191, 39, 7, 17, '#ba8461')}
    {rect(186, 37, 16, 4, '#694837')}{rect(189, 38, 10, 2, '#d49b70')}
    <path d="M87 67H96V60H103V53H111V46H119V39H128V32H139V27H175V32H185V39H194V46H202V53H210V60H219V67H228V73H87Z" fill="#64483d"/>
    <path d="M92 65H100V58H108V51H116V44H124V37H133V32H175V37H183V44H191V51H199V58H207V65H220V68H92Z" fill="#b96778"/>
    {Array.from({ length: 5 }, (_, row) => {
      const left = 102 + row * 7, y = 61 - row * 7, width = 108 - row * 14;
      return <g key={row}>{rect(left, y, width, 2, '#844b60')}
        {Array.from({ length: Math.floor(width / 12) }, (_, col) =>
          <g key={col}>{rect(left + col * 12 + 2, y - 4, 8, 2, '#dc8c98')}
            {rect(left + col * 12 + 10, y - 4, 2, 4, '#99566a')}</g>)}
      </g>;
    })}
    {rect(87, 68, 141, 3, '#e6a280')}
    {[106, 184].map(x => <g key={x}>
      {rect(x, 77, 21, 21, '#694837')}{rect(x + 3, 80, 15, 15, '#ffd982')}
      {rect(x + 9, 80, 3, 15, '#946345')}{rect(x + 3, 87, 15, 2, '#946345')}
      {rect(x - 2, 97, 25, 3, '#88583e')}{rect(x + 4, 81, 4, 3, '#fff1b7')}
    </g>)}
    {rect(140, 78, 23, 32, '#694837')}{rect(143, 81, 17, 27, '#9d6544')}
    {rect(146, 83, 2, 21, '#c18a5b')}{rect(154, 94, 3, 3, '#ffd66b')}
    {rect(137, 108, 29, 3, '#88583e')}
    {rect(242, 124, 52, 17, '#578d7f')}{rect(235, 129, 66, 9, '#578d7f')}
    {rect(244, 126, 48, 11, '#72b8bd')}{rect(239, 131, 58, 5, '#72b8bd')}
    {rect(249, 129, 13, 2, '#b5deda')}{rect(273, 134, 16, 2, '#a3d5d2')}
    {rect(260, 127, 7, 3, '#80a970')}{rect(262, 125, 3, 3, '#f2a5b1')}
    {[12, 31, 52, 72, 228, 244, 305].map((x, i) => <g key={x} transform={'translate(' + x + ' ' + (117 + i % 3 * 11) + ')'}>
      {rect(3, 3, 2, 9, '#54875b')}{rect(0, 6, 4, 2, '#69a264')}
      {rect(1, 0, 6, 5, i % 2 ? '#f5b4c4' : '#f4cf70')}{rect(3, 1, 2, 2, '#b77a55')}
    </g>)}
    {[8, 27, 46, 65, 224, 243, 262, 281, 300].map(x => <g key={x}>
      {rect(x, 147, 4, 13, '#946545')}{rect(x + 1, 145, 2, 3, '#d9a46e')}
      {rect(x, 151, 19, 3, '#b47f51')}
    </g>)}
    {rect(98, 132, 8, 5, '#769b6c')}{rect(96, 136, 12, 3, '#769b6c')}
    {rect(101, 130, 3, 3, '#f8b6c4')}{rect(113, 145, 6, 3, '#e5c68e')}
  </svg>;
}
