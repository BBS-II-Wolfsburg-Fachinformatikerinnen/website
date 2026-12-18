import svg from '../assets/icon.svg?raw';
import { png } from '../lib/png.ts';

// iOS füllt Transparenz sonst schwarz
export const GET = () => png(svg, 180, 180, '#eef1f6');
