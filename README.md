# Portfolio

Personal portfolio of Uğur, built with Next.js (static export), Tailwind CSS and Motion. English and Turkish, switched client-side.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export to ./out
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/layout.tsx` | Global metadata, Open Graph, JSON-LD |
| `src/app/robots.ts` | Generates `robots.txt` (points to the sitemap) |
| `src/app/sitemap.ts` | Generates `sitemap.xml` |
| `src/lib/site.ts` | Site constants (name, canonical URL, projects) |
| `src/lib/copy.ts` | EN / TR copy |
| `public/` | Static files copied as-is (`CNAME`, `.nojekyll`, `llms.txt`) |

## Deployment

The site is a static export served from `out/` (GitHub Pages or Cloudflare, see `wrangler.jsonc`).
The canonical URL lives in `src/lib/site.ts` and must match `public/CNAME`. Change both together if the domain changes.
