import sharp from 'sharp';

/** Rendert ein SVG beim Bauen als PNG. */
export async function png(svg: string, breite: number, hoehe: number, hintergrund?: string) {
  let bild = sharp(Buffer.from(svg), { density: 600 }).resize(breite, hoehe);
  if (hintergrund) bild = bild.flatten({ background: hintergrund });
  return new Response(new Uint8Array(await bild.png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
}
