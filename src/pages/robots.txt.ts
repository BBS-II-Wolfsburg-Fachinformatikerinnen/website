import type { APIRoute } from 'astro';
import { pfad } from '../lib/pfad.ts';

export const GET: APIRoute = ({ site }) =>
  new Response(
    import.meta.env.PUBLIC_INDEXABLE === 'true'
      ? `User-agent: *\nAllow: /\nSitemap: ${new URL(pfad('sitemap-index.xml'), site)}\n`
      : 'User-agent: *\nDisallow: /\n',
  );
