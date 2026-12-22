// Mapa de la lente: el rojo desplaza en horizontal, el azul en vertical y el centro gris queda quieto.
const lensMap = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" preserveAspectRatio="none">
<defs>
<linearGradient id="r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
<linearGradient id="b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient>
</defs>
<rect width="200" height="200" fill="#000"/>
<rect width="200" height="200" fill="url(#r)"/>
<rect width="200" height="200" fill="url(#b)" style="mix-blend-mode:screen"/>
<rect x="14" y="14" width="172" height="172" rx="30" fill="#808080" style="filter:blur(10px)"/>
</svg>`;

export function GlassFilter() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
      <filter id="liquid-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={`data:image/svg+xml,${encodeURIComponent(lensMap)}`} preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="40" xChannelSelector="R" yChannelSelector="B" />
      </filter>
    </svg>
  );
}
