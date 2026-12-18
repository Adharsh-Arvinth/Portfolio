# Telemetry · Adharsh Arvinth

## Run and verify

Use Node.js 22 and run `npm ci`, then `npm run dev`. Use `npm run lint`, `npm test`, `npm run build` and `npm run preview` to verify the static build. To test the serverless route locally, use `npx vercel dev` after linking a Vercel project. The Vite-only server previews the static site.

## Edit the content

Site copy, biography, project cards, public research, links, and labels live in `config.js`. The two project screenshots are from the published project sites. The retrieval artwork is an illustration. Skills are grouped by use and their graphics are decorative.

Supply the following to finish the personal integrations:

- Public Letterboxd username for `LETTERBOXD_USERNAME`. Add the TMDB API read access token to Vercel under `TMDB_READ_ACCESS_TOKEN` for posters. Keep it out of Git and client code.
- Gallery URL for `PHOTOGRAPHY_URL` when ready. Replace the AI-generated samples in `photography.frames` with your own images from `public/`, set each title and alt text, and omit `sample` for your own work.
- Public résumé PDF in `public/` and its filename in `contact.resume`. A public email and additional social URLs are optional. The default CTA opens GitHub.
- Official publication numbers and public URLs for the two patents if you want them linked. Keep any unpublished and patent-pending material out of the site.
- Final public domain for `siteUrl`. An optional custom social image can replace `ogImage`.

## Deploy to Vercel

Import the Portfolio repository into your Vercel account. Use the Vite preset, repository root, Node.js 22 and output directory `dist`. Add the TMDB token as a server-side environment variable and redeploy after setting the username. Set `siteUrl` in `config.js` to the resulting production URL before the final production build. The `/api/movies` route fetches the public diary at runtime, caches successful responses, and remains useful when posters are unavailable.

The scroll-pinned showcase and custom pointer run on fine-pointer desktop layouts. Touch and reduced-motion layouts show the projects in native document order. The WebGL hero falls back to a static contour graphic if WebGL is unavailable. Lighthouse 90+ and 60 fps on target hardware are performance targets that should be measured on the production deployment.
