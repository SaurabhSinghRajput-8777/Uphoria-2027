# Uphoria 2027: Some Stories Never End

The site for Uphoria 2027, Bennett University's cultural fest. Built with Next.js (App Router), React and TypeScript. The animations use plain canvas and WebGL, with no animation libraries.

## Run it

Needs Node.js 20.9 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. For a production build, use `npm run build` and `npm start`.

## Live site

This version is live at https://uphoriav9.vercel.app. Earlier ones are at uphoriav2 to uphoriav8.vercel.app. Each has its own Vercel project and is deployed with `vercel deploy --prod`.

## Where things are

- `content/uphoria.ts`: events, timings, venues, photos and links. Set `registerUrl` and the links in `brochures` here. While they are empty, the page says "coming soon". The pages shown of the event brochure are `public/assets/brochure/event-1.webp` to `event-4.webp`. Each event's `register` link is its own page on Unstop; an event without one says it opens soon.
- `content/event-details.ts`: the page of each competition (fee, team, rounds, rules, judging, prizes), from the team's Word documents. Its banner is `public/assets/events/<name>.webp`. The poster on its card is `public/assets/cards/<name>.webp`: `art/posters/draw.mjs` draws the picture, `art/posters/compose.py` sets it on the background and under the lettering of the banners, both in `art/posters/source/`; `art/posters/frame.mjs` makes the border of the cards (`public/assets/card-*.svg`).
- `app/`: the pages, metadata, fonts, `globals.css` (colours sampled from the logo artwork) and `pages.css` for the full pages.
- `components/`: one file for each part of the home page. `components/pages/` holds the full pages, `lib/pages.ts` their order in the menu.
- `sponsors` in `content/uphoria.ts`: the sponsors of 2027, by role. Their logos go in `public/assets/partners/2027/`; a role without a sponsor shows an empty slot. `partners` and `partnerKinds` are the roles on the Sponsorship page. Each has a 3D picture (`lib/art/partners.ts`), modelled in `art/partners/things.py` and rendered by `art/partners/make.py`; `art/partners/stage.py` renders the main stage. `conveners` and `enquiries` fill the footer; the partner button leads to the sponsorship contacts there. `pastSponsors` are the logos on page 16 of the brochure.
- `photos` in `content/uphoria.ts`: the photo row on the home page and the round wall on About. The fest photos are printed in red; the originals are in `art/photos-in-colour/`. `rooms` are the booking links on the Accommodation page.
- `lib/effects/`: the opening (`opening.ts`: the people in the book step into the logo while a line writes it), silk background, scroll thread and photo reel.
- `app/tour/` and `lib/tour/`: the 3D campus tour. `stops.ts` holds the stops and their words, `decor.ts` the fest decor.
- `lib/art/`: the custom illustrations (book covers, night tickets, hostel scene).
- `public/assets/`: logo, the 3D campus model, figures traced from the logo, photos and brochure cover.

## Confirm before going public

Artists and permission for the photos.
