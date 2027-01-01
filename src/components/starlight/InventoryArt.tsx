export type InventoryIcon = 'profile' | 'journal' | 'toolbox' | 'sketchbook' | 'letter' | 'document' | 'energy' | 'grid' | 'heat' | 'health' | 'food' | 'budget' | 'star';

const ink = '#654531', edge = '#986441', paper = '#fff0ce', gold = '#f5cb68';
const rose = '#e989a5', sage = '#8cb978', sky = '#86c5dc', lilac = '#c58b73';

/** Hand drawn at 48 pixels so the objects retain their detail at larger sizes. */
export function InventoryArt({ icon, size = 58 }: { icon: InventoryIcon; size?: number }) {
  let art;
  switch (icon) {
    case 'profile':
      art = <>
        <path fill={ink} d="M14 7h20v4h5v24h-5v5H13v-5H9V16h5z"/>
        <path fill="#78503e" d="M16 10h16v4h4v19h-5v4H15v-6h-3V18h4z"/>
        <path fill="#dfa581" d="M17 17h15v5h3v7h-4v5H20v-3h-4v-8h1z"/>
        <path fill="#51392f" d="M16 17h6v-4h9v5h-7v3h-8zM20 23h3v3h-3zM29 23h3v3h-3z"/>
        <path fill="#b66b60" d="M24 29h6v2h-6z"/>
        <path fill={ink} d="M13 34h8v3h10v-3h6v4h4v6H8v-6h5z"/>
        <path fill={rose} d="M14 36h5v3h14v-3h3v4h3v3H11v-3h3z"/>
        <path fill={paper} d="M22 38h3v3h-3z"/>
      </>;
      break;
    case 'journal':
    case 'sketchbook':
    case 'document': {
      const cover = icon === 'journal' ? gold : icon === 'sketchbook' ? sky : rose;
      art = <>
        <path fill={ink} d="M11 7h24v3h4v30h-4v4H10v-4H7V11h4z"/>
        <path fill="#bd8d64" d="M13 35h23v5H13z"/>
        <path fill={paper} d="M13 36h22v3H13z"/>
        <path fill={cover} d="M11 9h22v3h3v22H11z"/>
        <path fill={edge} d="M10 12h4v22h-4z"/>
        <path fill="#fff4dd" d="M15 11h17v2H15z"/>
        <path fill={ink} d="M18 17h14v12H18z"/>
        <path fill={paper} d="M20 19h10v8H20z"/>
        {icon === 'sketchbook' ? <path fill={rose} d="M21 25h2v-3h3v-2h3v3h-3v3h-5z"/>
          : <path fill={edge} d="M21 21h8v2h-8zM21 25h5v1h-5z"/>}
        <path fill={gold} d="M31 31h3v9h-3z"/>
        <path fill={paper} d="M15 41h13v1H15z"/>
      </>;
      break;
    }
    case 'toolbox':
      art = <>
        <path fill={ink} d="M17 7h15v4h4v7H12v-7h5z"/>
        <path fill={gold} d="M18 9h12v3H18zM14 12h3v6h-3zM31 12h3v6h-3z"/>
        <path fill={ink} d="M7 17h34v4h3v17h-4v5H8v-4H4V21h3z"/>
        <path fill={sage} d="M8 20h32v7H8zM7 29h34v8H7z"/>
        <path fill="#5e8c61" d="M8 37h32v3H8z"/>
        <path fill="#b9d49b" d="M10 21h27v2H10z"/>
        <path fill={ink} d="M20 25h8v8h-8z"/>
        <path fill={gold} d="M22 26h4v5h-4z"/>
      </>;
      break;
    case 'letter':
      art = <>
        <path fill={ink} d="M5 17h5v-4h6V9h5V6h7v4h5v4h6v4h4v21h-4v4H8v-4H5z"/>
        <path fill={lilac} d="M8 19h32v19H8z"/>
        <path fill={paper} d="M13 14h21v16H13z"/>
        <path fill={edge} d="M16 17h14v2H16zM16 21h11v2H16z"/>
        <path fill="#d1bdf0" d="M8 22l16 11 16-11v16H8z"/>
        <path fill="#9079bd" d="M8 23h4v3h4v3h4v3h4v2h-5v-3h-4v-3h-4v-3H8zM36 25h4v3h-4v3h-4v3h-5v-3h4v-3h5z"/>
        <path fill={rose} d="M21 30h6v6h-6z"/>
      </>;
      break;
    case 'star':
      art = <><path fill={ink} d="M20 5h8v8h5v4h10v8h-6v5h-5v12h-7v-5h-5v5h-8V30H7v-5H3v-8h11v-4h6z"/>
        <path fill={gold} d="M21 8h5v9h7v3h7v4h-7v5h-5v8h-3v-5h-5v5h-4v-9h-5v-5H7v-3h10v-4h4z"/>
        <path fill={paper} d="M22 11h3v7h-3zM12 21h8v2h-8z"/></>;
      break;
    default: {
      const fill = icon === 'grid' ? sage : icon === 'heat' ? lilac : icon === 'health' ? rose : icon === 'energy' || icon === 'food' ? gold : sky;
      art = <>
        <path fill={ink} d="M7 8h32v4h4v23h-5v5H9v-5H5V12h2z"/>
        <path fill={edge} d="M9 10h28v3h4v20H9z"/>
        <path fill={paper} d="M10 13h27v19H10z"/>
        <path fill={fill} d="M12 15h23v15H12z"/>
        <path fill="#ffffff55" d="M13 16h20v2H13z"/>
        {icon === 'energy' && <path fill={ink} d="M24 17h5l-5 6h5l-9 7 2-6h-5z"/>}
        {icon === 'grid' && <path fill={ink} d="M15 25h4v4h-4zM21 21h4v8h-4zM27 18h4v11h-4z"/>}
        {icon === 'heat' && <path fill={ink} d="M14 24h5v-4h4v6h3v-8h4v5h4v3h-5v-4h-1v7h-6v-6h-2v4h-6z"/>}
        {icon === 'health' && <path fill={paper} d="M21 18h5v4h5v5h-5v3h-5v-3h-5v-5h5z"/>}
        {icon === 'food' && <path fill={ink} d="M16 22h15v5h-3v3H19v-3h-3zM19 19h9v2h-9z"/>}
        {icon === 'budget' && <path fill={ink} d="M20 19h9v3h-7v2h6v4h-4v2h-3v-2h-4v-2h8v-1h-7v-4h2z"/>}
        <path fill={ink} d="M20 35h8v5h7v3H13v-3h7z"/>
        <path fill={gold} d="M21 36h5v5h-5z"/>
      </>;
    }
  }
  // Small highlights, bindings and fittings distinguish the objects at slot size.
  const details: Record<InventoryIcon, React.ReactNode> = {
    profile: <>
      <path fill="#a77554" d="M16 11h3v2h-3zM21 9h9v2h-9zM12 19h2v11h-2z"/>
      <path fill="#edb897" d="M18 19h3v2h-3zM24 26h3v2h-3z"/>
      <path fill="#d49b60" d="M14 35h3v4h-3zM33 35h3v4h-3z"/>
    </>,
    journal: <>
      <path fill="#91623c" d="M11 15h4v2h-4zM11 22h4v2h-4zM11 29h4v2h-4zM17 32h12v1H17z"/>
      <path fill="#fff0b8" d="M16 14h15v1H16zM16 30h2v2h-2z"/>
    </>,
    sketchbook: <>
      <path fill="#547d91" d="M11 14h3v17h-3zM17 31h12v2H17z"/>
      <path fill="#64412e" d="M28 25l8-12 3 2-8 12-5 3z"/>
      <path fill="#f4c56a" d="M29 24l7-10 2 1-7 11z"/>
      <path fill="#dc8290" d="M35 15l2-3 3 2-2 3z"/>
    </>,
    document: <>
      <path fill="#b76568" d="M11 13h3v19h-3zM27 29h5v9h-2v-2h-3z"/>
      <path fill="#e9be6c" d="M26 26h7v5h-7z"/>
      <path fill="#fff0c9" d="M28 27h3v2h-3zM16 14h14v2H16z"/>
    </>,
    toolbox: <>
      <path fill="#416e75" d="M8 31h10v3H8zM29 31h10v3H29z"/>
      <path fill="#f5d387" d="M9 24h3v3H9zM35 24h3v3h-3zM23 27h2v3h-2z"/>
      <path fill="#d1ddd0" d="M10 29h8v1h-8zM30 29h8v1h-8z"/>
    </>,
    letter: <>
      <path fill="#a66b55" d="M10 35h4v2h-4zM34 35h4v2h-4z"/>
      <path fill="#ffd29b" d="M22 31h4v2h-4z"/>
      <path fill="#fff5d8" d="M16 15h13v1H16z"/>
    </>,
    star: <path fill="#d59b45" d="M25 27h3v5h-3zM30 24h5v2h-5z"/>,
    grid: <path fill="#e8c482" d="M13 18h2v10h-2zM16 28h17v1H16z"/>,
    heat: <path fill="#e8c482" d="M13 18h2v10h-2zM16 28h17v1H16z"/>,
    energy: <path fill="#e8c482" d="M13 18h2v10h-2zM16 28h17v1H16z"/>,
    health: <path fill="#e8c482" d="M13 18h2v10h-2zM16 28h17v1H16z"/>,
    food: <path fill="#e8c482" d="M13 18h2v10h-2zM16 28h17v1H16z"/>,
    budget: <path fill="#e8c482" d="M13 18h2v10h-2zM16 28h17v1H16z"/>
  };
  return <svg viewBox="0 0 48 48" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
    <path fill="#65453133" d="M8 42h32v3H8z"/>{art}{details[icon]}
  </svg>;
}
