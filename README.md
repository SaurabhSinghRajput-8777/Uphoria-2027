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

https://uphoria-2027.vercel.app, deployed from this folder with `vercel deploy --prod`.

## Where things are

- `content/uphoria.ts`: events, nights, photos, partner types and links. Set `registerUrl`, `brochureUrl`, `sponsorEmail` and `stayEmail` here. While they are empty, the page says "coming soon".
- `app/`: the page, metadata, fonts and `globals.css` (colours sampled from the logo artwork).
- `components/`: one file for each part of the page.
- `lib/effects/`: hero shards, silk background, scroll thread and photo reel.
- `lib/art/`: the custom illustrations (book covers, night tickets, hostel scene).
- `public/assets/`: logo, figures traced from the logo, photos and brochure cover.

## Confirm before going public

Event list (names are from earlier editions), accommodation rules and price, partner types, artists, and permission for the photos.
