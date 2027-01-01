import { InventoryArt, type InventoryIcon } from '@/components/starlight/InventoryArt';

const icons: Record<string, InventoryIcon> = {
  about: 'profile', experience: 'journal', engineering: 'grid', design: 'sketchbook', contact: 'letter'
};
const accents: Record<string, string> = {
  about: '#e989a5', experience: '#f5cb68', engineering: '#8cb978', design: '#86c5dc', contact: '#ae99db'
};

/** Small scenes drawn on the same pixel grid as the workshop objects. */
export function PageIllustration({ page }: { page: keyof typeof icons }) {
  return <svg className="page-illustration" viewBox="0 0 120 72" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#d6b78c" d="M0 0h120v72H0z"/>
    <path fill="#f6dfb6" d="M3 3h114v47H3z"/>
    <path fill="#d6b78c" d="M3 15h114v1H3zM3 30h114v1H3zM20 3h1v12h-1zM87 16h1v14h-1z"/>
    <path fill="#a66b42" d="M3 48h114v4H3z"/>
    <path fill="#d3a06c" d="M3 52h114v17H3z"/>
    <path fill="#b58354" d="M3 60h114v1H3zM25 53h1v7h-1zM91 61h1v8h-1z"/>
    <path fill="#654531" d="M9 10h24v23H9z"/>
    <path fill="#fff0ce" d="M11 12h20v19H11z"/>
    <path fill={accents[page]} d="M13 15h16v12H13z"/>
    <path fill="#fff0ce" d="M15 17h4v2h-4zM19 22h8v2h-8z"/>
    <path fill="#654531" d="M89 10h21v3H89zM91 3h4v7h-4zM97 5h4v5h-4zM103 2h4v8h-4z"/>
    <path fill="#a66b42" d="M92 4h2v6h-2zM104 3h2v7h-2z"/>
    <path fill="#654531" d="M95 43h17v8H95z"/>
    <path fill="#e989a5" d="M97 44h13v5H97z"/>
    <path fill="#598360" d="M102 33h3v11h-3zM96 35h6v5h-6zM105 31h6v6h-6z"/>
    <g transform="translate(32 10) scale(.9)"><InventoryArt icon={icons[page]} /></g>
    <path fill="#f5cb68" d="M37 12h2v4h-2zM35 13h6v2h-6z"/>
  </svg>;
}
