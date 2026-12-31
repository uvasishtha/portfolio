type Point = [number, number];
const project = (x: number, y: number, z: number): Point => [190 + x - y, 103 + (x + y) * .46 - z];
const points = (vertices: [number, number, number][]) => vertices.map(v => project(...v).join(',')).join(' ');
type Block = { x: number; y: number; z: number; w: number; d: number; h: number; colors: [string, string, string] };
const wood: Block['colors'] = ['#d59a63', '#a66b42', '#794a36'];
const dark: Block['colors'] = ['#776184', '#51435e', '#382e48'];
const cream: Block['colors'] = ['#fff1d2', '#dfc394', '#b39170'];
const leaf: Block['colors'] = ['#a6cd83', '#79a66a', '#4d7659'];
const rose: Block['colors'] = ['#f6a1a7', '#ce7184', '#994d68'];
function Cube({ x, y, z, w, d, h, colors }: Block) {
  return <g>
    <polygon points={points([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]])} fill={colors[0]}/>
    <polygon points={points([[x,y+d,z+h],[x+w,y+d,z+h],[x+w,y+d,z],[x,y+d,z]])} fill={colors[1]}/>
    <polygon points={points([[x+w,y,z+h],[x+w,y+d,z+h],[x+w,y+d,z],[x+w,y,z]])} fill={colors[2]}/>
  </g>;
}
const block = (x:number,y:number,z:number,w:number,d:number,h:number,colors:Block['colors']):Block => ({x,y,z,w,d,h,colors});
const books = Array.from({length: 10}, (_, i) => block(12+i*5, 4, 49, 4, 9, 10+(i*7%8), [rose,leaf,cream,dark,wood][i%5]));
const furniture: Block[] = [
  block(8,4,45,62,15,4,wood), ...books,
  block(87,3,38,28,3,27,wood), block(90,6,41,22,1,21,cream),
  block(20,29,0,8,8,32,wood), block(86,29,0,8,8,32,wood),
  block(20,64,0,8,8,32,wood), block(86,64,0,8,8,32,wood),
  block(16,25,30,83,52,5,wood),
  block(37,30,35,26,9,3,dark), block(47,32,38,5,4,8,dark),
  block(28,30,45,43,5,24,dark),
  block(30,52,35,34,12,2,cream), block(71,51,35,6,8,3,dark),
  block(82,29,35,9,9,8,rose), block(82,30,43,2,2,16,leaf),
  block(76,29,48,7,5,5,leaf),block(84,29,53,7,5,6,leaf),block(81,29,58,5,5,5,leaf),
  block(43,68,35,12,10,2,cream), block(44,68,37,9,8,5,rose),
  block(46,76,0,5,5,14,dark),block(38,77,12,24,22,5,rose),
  block(38,94,17,24,5,18,rose),
  block(111,71,0,17,17,13,wood), block(118,77,13,3,3,21,leaf),
  block(108,75,20,12,7,6,leaf),block(120,76,26,10,7,7,leaf),block(115,75,33,9,8,6,leaf),
  block(6,77,0,18,18,4,wood),block(11,80,4,10,10,24,wood),
  block(9,78,28,15,15,3,wood),block(10,79,31,13,13,5,cream)
];
export function WorkshopScene({ night = false }: { night?: boolean }) {
  return <svg className={`iso-scene${night ? ' iso-scene--night' : ''}`} viewBox="0 0 380 235" role="img" aria-label="Original isometric pixel illustration of a workshop with a glowing computer, books, plants and a window at twilight" shapeRendering="crispEdges">
    <path fill="#554760" d="M0 0h380v235H0z"/>
    {Array.from({length:55},(_,i)=><path key={i} className={i%5===0?'scene-star':undefined} fill={i%3===0?'#f9d65c':'#c6b4d5'} d={`M${(i*71+13)%376} ${(i*37+9)%218}h${i%5===0?3:1}v${i%5===0?3:1}h-${i%5===0?3:1}z`}/>)}
    <polygon points={points([[0,0,-7],[150,0,-7],[150,120,-7],[0,120,-7]])} fill="#573b35"/>
    <Cube {...block(0,0,-5,150,120,5,wood)}/>
    <polygon points={points([[0,0,0],[150,0,0],[150,120,0],[0,120,0]])} fill="#d2a675"/>
    {Array.from({length:15},(_,i)=><g key={i}>
      <polyline points={points([[i*10,0,.2],[i*10,120,.2]])} stroke="#aa805c" strokeWidth="1" fill="none"/>
      {Array.from({length:3},(_,j)=><polyline key={j} points={points([[i*10+2, 8+j*39+(i%3)*5,.4],[i*10+2, 27+j*39,.4]])} stroke="#bb9068" strokeWidth="1" fill="none"/>)}
    </g>)}
    <polygon points={points([[0,0,0],[150,0,0],[150,0,77],[0,0,77]])} fill="#bc927f"/>
    <polygon points={points([[0,0,0],[0,120,0],[0,120,77],[0,0,77]])} fill="#d9b39a"/>
    {Array.from({length:7},(_,i)=><g key={i} fill="none" stroke="#aa8275" strokeWidth="1">
      <polyline points={points([[0,0,10+i*10],[0,120,10+i*10]])}/>
      <polyline points={points([[0,0,10+i*10],[150,0,10+i*10]])}/>
    </g>)}
    <polyline points={points([[0,120,77],[0,0,77],[150,0,77]])} fill="none" stroke="#f3ce9f" strokeWidth="3"/>
    <polyline points={points([[0,120,2],[0,0,2],[150,0,2]])} fill="none" stroke="#795344" strokeWidth="3"/>
    <polygon points={points([[0,21,29],[0,67,29],[0,67,68],[0,21,68]])} fill="#704b3d"/>
    <polygon points={points([[0,24,32],[0,64,32],[0,64,65],[0,24,65]])} fill="#7d78a1"/>
    <polygon points={points([[0,24,32],[0,64,32],[0,64,39],[0,53,43],[0,42,38],[0,33,45],[0,24,40]])} fill="#779b79"/>
    <polyline points={points([[0,44,32],[0,44,65]])} stroke="#e2b57f" strokeWidth="2"/>
    <polyline points={points([[0,24,49],[0,64,49]])} stroke="#e2b57f" strokeWidth="2"/>
    {Array.from({length:5},(_,i)=><g key={i}>{<polygon className="scene-star" points={points([[0,27+i*7,55+i%3*3],[0,29+i*7,55+i%3*3],[0,29+i*7,57+i%3*3],[0,27+i*7,57+i%3*3]])} fill="#f9d65c"/>}</g>)}
    <polygon points={points([[12,0,6],[112,0,6],[112,0,30],[12,0,30]])} fill="#ad806f"/>
    <polygon points={points([[29,65,.5],[102,65,.5],[102,110,.5],[29,110,.5]])} fill="#ad7585"/>
    <polygon points={points([[33,69,.7],[98,69,.7],[98,106,.7],[33,106,.7]])} fill="#cc929d"/>
    {Array.from({length:9},(_,i)=><polyline key={i} points={points([[35+i*7,71,1],[35+i*7,104,1]])} fill="none" stroke="#b67d8e" strokeWidth="1"/>)}
    {furniture.map((b,i)=><Cube key={i} {...b}/>)}
    <polygon points={points([[31,35.2,48],[68,35.2,48],[68,35.2,66],[31,35.2,66]])} fill="#5c5078"/>
    {Array.from({length:7},(_,i)=><polygon key={i} points={points([[34+i*4,35.4,50],[36+i*4,35.4,50],[36+i*4,35.4,53+(i*7%9)],[34+i*4,35.4,53+(i*7%9)]])} fill="#79c9e8"/>)}
    <polyline points={points([[34,35.5,63],[48,35.5,63]])} stroke="#f9d65c" strokeWidth="2"/>
    {Array.from({length:8},(_,i)=><polyline key={i} points={points([[32+i*4,54,37.2],[32+i*4,61,37.2]])} stroke="#a58b77" strokeWidth="1"/>)}
    {Array.from({length:4},(_,i)=><polyline key={i} points={points([[32,54+i*2,37.4],[60,54+i*2,37.4]])} stroke="#a58b77" strokeWidth="1"/>)}
    {Array.from({length:10},(_,i)=><polyline key={i} points={points([[13+i*5,13,51],[16+i*5,13,51]])} stroke="#fff1d2" strokeWidth="1"/>)}
    <polyline points={points([[18,76,32],[96,76,32]])} stroke="#e1ae77" strokeWidth="2"/>
    <polyline points={points([[18,75,31],[44,75,31]])} stroke="#825139" strokeWidth="1"/>
    <polyline points={points([[90,30,46],[90,30,55]])} stroke="#c3df9b" strokeWidth="2"/>
    <Cube {...block(99,32,35,3,3,24,wood)}/><Cube {...block(90,30,56,16,10,4,wood)}/>
    <g className="scene-lamp"><Cube {...block(92,31,54,12,8,3,['#ffe998','#f9d65c','#bf8244'])}/></g>
    <g className="scene-character" transform="translate(146 168)">
      <path fill="#694c3d" d="M3 28h23v3H3z"/>
      <path fill="#49352f" d="M8 3h12v3h3v13h-4v3H7v-4H5V8h3z"/>
      <path fill="#795445" d="M9 4h8v3h-8z M6 8h3v8H6z"/>
      <path fill="#d69a76" d="M10 8h9v8h-2v3h-6v-3H9v-5h1z"/>
      <path fill="#49352f" d="M12 11h2v2h-2z M17 11h2v2h-2z"/>
      <path fill="#f26d85" d="M9 18h10v3h3v5h-5v-3h-6v3H7v-5h2z"/>
      <path fill="#a96d51" d="M7 25h4v3H7z M19 24h4v3h-4z"/>
      <path fill="#67975d" d="M10 24h9v4h-4v2h-5z"/>
      <path fill="#49352f" d="M9 29h6v2H9z M16 28h5v3h-5z"/>
    </g>
  </svg>;
}
