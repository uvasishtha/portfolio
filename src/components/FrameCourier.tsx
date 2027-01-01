/** Fixed brass corner fittings keep the frame readable without a roaming sprite. */
export function FrameCourier() {
  return <div className="frame-courier frame-fittings" aria-hidden="true">
    {['nw', 'ne', 'sw', 'se'].map(corner => <svg key={corner} className={'frame-fitting frame-fitting--' + corner}
      viewBox="0 0 28 28" width="28" height="28" shapeRendering="crispEdges">
      <path fill="#654531" d="M0 0h28v7H9v21H0z"/>
      <path fill="#c18a55" d="M2 2h24v3H7v21H2z"/>
      <path fill="#f2c783" d="M3 3h20v1H5v20H3z"/>
      <path fill="#8f5d3d" d="M8 8h8v3h-5v5H8z"/>
      <path fill="#f9d66b" d="M8 8h4v4H8z"/>
      <path fill="#895a3b" d="M19 2h3v3h-3zM2 19h3v3H2z"/>
    </svg>)}
  </div>;
}
