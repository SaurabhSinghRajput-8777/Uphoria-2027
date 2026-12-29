# Uphoria 2027: Some Stories Never End

> **Live: https://uphoriav6.vercel.app**
> 
> Version 6: Register buttons open Unstop, past sponsors, accommodation prices and booking links, and the red photo carousel with past artists. This is the code that is live at that link.

The site for Uphoria 2027, Bennett University's cultural fest. Built with Next.js (App Router), React and TypeScript. The animations use plain canvas and WebGL, with no animation libraries.

## Run it

Needs Node.js 20.9 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. For a production build, use `npm run build` and `npm start`.

## Live site

This version is live at https://uphoriav6.vercel.app. Earlier ones are at uphoriav2 to uphoriav5.vercel.app. Each has its own Vercel project and is deployed with `vercel deploy --prod`.

## Where things are

- `content/uphoria.ts`: events, timings, venues, photos and links. Set `registerUrl` and `brochureUrl` here. While they are empty, the page says "coming soon". Each event's `register` link is its own page on Unstop; an event without one says it opens soon.
- `app/`: the pages, metadata, fonts, `globals.css` (colours sampled from the logo artwork) and `pages.css` for the full pages.
- `components/`: one file for each part of the home page. `components/pages/` holds the full pages, `lib/pages.ts` their order in the menu.
- `partners` in `content/uphoria.ts`: the names and logos on the Sponsorship page. `conveners`, `enquiry` and `sponsorEmail` fill the footer and the partner button. `pastSponsors` are the logos on page 16 of the brochure.
- `photos` in `content/uphoria.ts`: the photo row on the home page and the round wall on About. The fest photos are printed in red; the originals are in `art/photos-in-colour/`. `rooms` are the booking links on the Accommodation page.
- `lib/effects/`: the opening (`opening.ts`: the people in the book step into the logo while a line writes it), silk background, scroll thread and photo reel.
- `app/tour/` and `lib/tour/`: the 3D campus tour. `stops.ts` holds the stops and their words, `decor.ts` the fest decor.
- `lib/art/`: the custom illustrations (book covers, night tickets, hostel scene).
- `public/assets/`: logo, the 3D campus model, figures traced from the logo, photos and brochure cover.

## Confirm before going public

Artists and permission for the photos.
