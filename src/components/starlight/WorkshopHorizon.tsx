/** Hand-drawn pixel landscape for the workshop's title bar. */
export function WorkshopHorizon() {
  return <svg className="workshop-horizon" viewBox="0 0 180 48" aria-hidden="true" shapeRendering="crispEdges">
    <defs><clipPath id="horizon-window"><path d="M4 0H176V4H180V44H176V48H4V44H0V4H4Z" /></clipPath></defs>
    <g clipPath="url(#horizon-window)">
      <path fill="#544568" d="M0 0H180V48H0Z" />
      <path fill="#786083" d="M0 20H180V48H0Z" />
      <path fill="#ab809a" d="M0 30H180V48H0Z" />
      <path fill="#efbb9f" d="M0 39H180V48H0Z" />
      <g className="horizon-stars" fill="#ffe6a9">
        <path d="M22 5H24V9H28V11H24V15H22V11H18V9H22Z M103 4H105V7H108V9H105V12H103V9H100V7H103Z" />
        <path d="M45 6H47V8H45Z M75 13H77V15H75Z M126 10H128V12H126Z M166 6H168V8H166Z" />
      </g>
      <path fill="#ffe5ad" d="M143 5H154V8H158V17H154V21H143V18H139V9H143Z" />
      <path fill="#f4ca9c" d="M143 9H146V12H143Z M151 15H155V18H151Z" />
      <path fill="#675774" d="M0 35H13V31H23V27H34V30H43V34H59V28H68V23H79V26H87V31H101V35H117V30H128V26H139V30H150V34H164V29H180V48H0Z" />
      <path fill="#49425e" d="M0 40H16V36H27V32H37V36H48V40H68V36H79V32H89V36H98V40H117V36H130V32H140V35H152V40H169V35H180V48H0Z" />
      <path fill="#38354c" d="M0 44H30V41H53V44H73V41H106V44H135V40H156V43H180V48H0Z" />
      <path fill="#f8d48c" d="M65 32H69V35H65Z M72 29H75V32H72Z M133 34H136V37H133Z" />
    </g>
  </svg>;
}
