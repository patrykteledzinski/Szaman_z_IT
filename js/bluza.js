// Rysuje bluzę z kapturem (SVG) w wybranym kolorze, z nadrukiem z przodu albo z tyłu.
// Użycie: element.innerHTML = bluza({ kolor, jasna, strona: 'przod' | 'tyl', przod: 'img/...', tyl: 'img/...' })
function bluza(o) {
  const cien = 'rgba(0,0,0,.16)', cien2 = 'rgba(0,0,0,.28)';
  const obrys = o.jasna ? '#c9c9c4' : 'rgba(255,255,255,.10)';
  const k = o.kolor;
  const korpus = 'M128 68 Q200 44 272 68 L340 98 Q366 110 371 138 L393 330 Q395 350 378 352 L350 354 Q335 354 333 338 L318 205 L320 418 Q320 440 298 440 L102 440 Q80 440 80 418 L82 205 L67 338 Q65 354 50 354 L22 352 Q5 350 7 330 L29 138 Q34 110 60 98 Z';
  let s = `<svg viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="${obrys}" stroke-width="2">`;
  if (o.strona === 'tyl') s += `<path d="M126 78 Q130 8 200 6 Q270 8 274 78 Q200 98 126 78Z" fill="${k}"/><path d="M126 78 Q130 8 200 6 Q270 8 274 78 Q200 98 126 78Z" fill="${cien}" stroke="none"/>`;
  s += `<path d="${korpus}" fill="${k}"/>`;
  s += `<path d="M82 205 L84 140 M318 205 L316 140" fill="none" stroke="${cien}" stroke-width="3"/>`;
  s += `<rect x="80" y="418" width="240" height="22" rx="10" fill="${cien}" stroke="none"/>`;
  s += `<path d="M22 340 L52 342 L50 354 L22 352Z M378 340 L348 342 L350 354 L378 352Z" fill="${cien}" stroke="none"/>`;
  if (o.strona === 'przod') {
    s += `<path d="M140 70 Q200 0 260 70 Q245 122 200 128 Q155 122 140 70Z" fill="${k}"/>`;
    s += `<path d="M152 72 Q200 22 248 72 Q235 110 200 114 Q165 110 152 72Z" fill="${cien2}" stroke="none"/>`;
    s += `<path d="M182 118 Q180 160 186 196 M218 118 Q220 160 214 196" fill="none" stroke="${o.jasna ? '#bdbdb8' : '#888'}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M135 335 L265 335 L280 400 L120 400Z" fill="${cien}" stroke="none"/>`;
  } else {
    s += `<path d="M150 70 Q200 52 250 70" fill="none" stroke="${cien2}" stroke-width="4"/>`;
  }
  s += `</g></svg>`;
  s += o.strona === 'przod'
    ? `<img class="nadruk przod" src="${o.przod}" alt="">`
    : `<img class="nadruk tyl" src="${o.tyl}" alt="">`;
  return s;
}
