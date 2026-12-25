# Zenaura

Website for a skin, hair and personal care brand, built around "Rooted in Ritual". Next.js, TypeScript, Tailwind CSS, GSAP and three.js.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build && pnpm start
```

## Before launch

These are placeholders:

- [ ] Products, prices, sizes and ingredients: `src/data/products.ts`
- [ ] Email, phone, hours and social links: `src/data/brand.ts`
- [ ] Reviews: `src/data/testimonials.ts` (remove `isSample` once an entry is real)
- [ ] Delivery and storage answers: `src/data/faq.ts`
- [ ] Privacy policy and terms: `src/data/legal.ts` (drafts, need review)
- [ ] Logo: `src/components/ui/logo.tsx`, `RootMark` in `src/components/icons/glyphs.tsx`, `src/app/icon.svg`
- [ ] Photos: `public/images` (sources in `docs/image-credits.md`)
- [ ] Environment variables below

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Live address, used for canonical links, the sitemap and social previews |
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | URL that receives contact form entries as JSON. Until it is set, the form tells visitors nothing was sent and offers email instead |

## Replacing images

Save the new file over the old one with the same name, or change the path in `src/data`. For a product, change `image` and remove `packaging` so the page shows your photo instead of the 3D pack.

The hero jar is live 3D and fits a gap in `hero/scenery.webp`. Replace `forest.webp` freely; replace `scenery.webp` and `jar.webp` together.

## Structure

| Folder | Holds |
|---|---|
| `src/data` | All content |
| `src/types` | Content, product, form and future order types |
| `src/components` | UI, fed by props |
| `src/lib/services` | Product repository and enquiry service: swap these for an API |
| `src/lib/three` | Packaging models and scenes |
| `src/app` | Routes |
