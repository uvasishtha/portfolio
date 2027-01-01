/** A little hand-drawn landscape in the workshop's title bar. */
export function WorkshopHorizon() {
  return <svg className="workshop-horizon" viewBox="0 0 180 48" aria-hidden="true" shapeRendering="crispEdges">
    <path fill="#87c7d6" d="M0 0h180v48H0z"/>
    <path fill="#a9d9db" d="M0 20h180v28H0z"/>
    <path fill="#f4d8aa" d="M0 33h180v15H0z"/>
    <g className="horizon-stars">
      <path fill="#fff0b9" d="M142 5h11v3h4v9h-4v4h-11v-4h-4V9h4z"/>
      <path fill="#f2bd75" d="M144 9h3v3h-3zM151 15h3v3h-3z"/>
    </g>
    <path fill="#f8edcf" d="M12 13h7v-3h10v3h7v4H12zM72 8h5V6h9v2h6v3H72zM108 20h7v-3h9v3h8v3h-24z"/>
    <path fill="#638d9d" d="M42 8h3v2h3V8h3v2h-3v2h-3v-2h-3zM57 14h3v2h3v-2h2v2h-3v2h-3v-2h-2z"/>
    <path fill="#8fac9b" d="M0 33h13v-4h10v-5h11v4h9v5h13v-5h10v-6h10v4h8v5h15v3h12v-5h12v-4h12v4h13v4h15v-5h17v-5h10v5h10v18H0z"/>
    <path fill="#639282" d="M0 40h16v-5h13v-4h8v4h11v5h15v-4h15v-4h10v4h11v4h16v-5h13v-4h9v4h11v5h15v-4h14v-4h11v4h12v12H0z"/>
    <path fill="#46746b" d="M0 44h27v-3h24v3h20v-3h22v3h24v-3h23v3h20v-3h20v3h20v4H0z"/>
    <path fill="#efc587" d="M77 32h6v7h-6zM91 35h5v6h-5zM133 33h6v7h-6z"/>
    <path fill="#b96e59" d="M75 32h3v-3h4v3h3v2H75zM89 35h3v-3h3v3h3v2h-9zM131 33h3v-3h4v3h3v2h-10z"/>
    <path fill="#fff0bc" d="M79 35h2v3h-2zM93 37h2v3h-2zM135 36h2v3h-2z"/>
  </svg>;
}
