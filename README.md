# Uphoria 2027: Some Stories Never End

The single-page site for Uphoria 2027, Bennett University's cultural fest. Built with Next.js (App Router), React and TypeScript. The animations use plain canvas and WebGL, with no animation libraries.

## Run it

Needs Node.js 20.9 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. For a production build, use `npm run build` and `npm start`.

## Live site

The first version is at https://uphoria-2027.vercel.app and the current one at https://uphoriav2.vercel.app, each deployed with `vercel deploy --prod`.

## Where things are

- `content/uphoria.ts`: events, timings, venues, photos and links. Set `registerUrl`, `brochureUrl` and `stayEmail` here. While they are empty, the page says "coming soon". An event with its own form gets a `register` link.
- `app/`: the page, metadata, fonts and `globals.css` (colours sampled from the logo artwork).
- `components/`: one file for each part of the page.
- `lib/effects/`: hero shards, silk background, scroll thread and photo reel.
- `app/tour/` and `lib/tour/`: the 3D campus tour. `stops.ts` holds the stops and their words, `decor.ts` the fest decor.
- `lib/art/`: the custom illustrations (book covers, night tickets, hostel scene).
- `public/assets/`: logo, the 3D campus model, figures traced from the logo, photos and brochure cover.

## Confirm before going public

Accommodation rules and price, artists, and permission for the photos.
