import { books, days } from '@/content/uphoria';
import { BRANDS, FOOD, RIDES } from '@/lib/fair';

type Point = [x: number, y: number, z: number];
export type Stop = {
  id: string;
  title: string;
  line?: string; // a short line under the title
  text: string;
  events: string[]; // or, on the Cricket Ground, what stands there
  eye: Point;
  look: Point;
  via?: Point[]; // the way here from the stop before
  narrow?: Point; // where to stand instead on an upright phone screen
};

const all = books.flatMap((b) => b.events);
const at = (test: RegExp) => all.filter((e) => test.test(e.venue)).map((e) => e.name);

/* Room codes in the schedule end with the block, for example 103-N-LH is in N block. */
export const STOPS: Stop[] = [
  {
    id: 'gate',
    title: 'Gate No. 1',
    text: 'The first glimpse of what’s to come. Step through the gates, follow the path, and let the UPHORIA experience unfold.',
    events: [],
    eye: [-40, 3.4, 109],
    look: [0, 8.5, 113.5],
    narrow: [-54, 3.6, 110],
  },
  {
    id: 'blocks',
    title: 'N and P Blocks',
    text: 'Singing, drama, quizzes and poetry fill the halls on both sides of the lawn.',
    events: at(/-(N|P)-/),
    via: [
      [-16, 15, 112],
      [22, 13, 100],
    ],
    eye: [66, 3.2, 84],
    look: [110, 5, 84],
  },
  {
    id: 'plaza',
    title: 'A and B Blocks',
    line: 'At the heart of it all.',
    text: 'Right in the middle of it all, a little piece of imagination comes to life. Take a closer look, turn the page, and discover what awaits.',
    events: at(/-(A|B)-/),
    via: [
      [140, 6, 87],
      [192, 7, 91],
      [212, 6, 109],
    ],
    eye: [277, 3, 110],
    look: [300, 7.4, 113.8],
  },
  {
    id: 'food',
    title: 'Melting Pot',
    text: 'Where flavours meet, conversations flow and every table has room for one more. A little food, a little laughter, and all the flavours of UPHORIA in one place.',
    events: [],
    via: [
      [290, 11, 113],
      [303, 15, 113.6],
      [319, 12, 112],
      [328.5, 10, 98],
      [327.5, 9, 40],
      [326.5, 8, 0],
    ],
    eye: [327.6, 3.6, -36],
    look: [337, 3.2, -72],
  },
  {
    id: 'c5',
    title: 'C5 Stage',
    text: 'Between the hostels, surrounded by balconies and familiar faces, C5 is where performances bring the entire campus together.',
    events: at(/^C5/),
    via: [
      [330, 34, 8],
      [372, 58, 62],
      [412, 34, 104],
    ],
    eye: [421, 3.4, 86],
    look: [419.5, 5, 45],
  },
  {
    id: 'partners',
    title: 'The Brand Boulevard',
    line: 'Where brands meet the experience.',
    text: 'Explore brand showcases, interactive activities and exciting collaborations that add to the UPHORIA experience.',
    events: [
      'Cricket Ground',
      `${BRANDS.length} brand stalls`,
      `${FOOD.length} food stalls`,
      ...Object.values(RIDES).map((r) => r.name),
      'Activation area',
    ],
    via: [
      [414, 34, 100],
      [372, 58, 52],
      [270, 58, -14],
      [176, 32, -34],
    ],
    eye: [126, 11.5, -46],
    look: [72, 3.4, -84],
    narrow: [136, 12.5, -43],
  },
  {
    id: 'main',
    title: 'The Grand Stage',
    line: 'The heartbeat of UPHORIA.',
    text: 'From live music to electrifying performances, the German Hangar is where the energy builds, the crowd comes together and UPHORIA 2027 comes alive.',
    events: [...at(/^German/), ...new Set(days.flatMap((d) => d.night.map((n) => n.name)))],
    via: [
      [140, 26, -34],
      [186, 50, 8],
      [226, 44, 66],
      [226, 16, 108],
      [203, 4.4, 113],
      [183, 2.7, 113.3],
      [160, 3.2, 113.3],
    ],
    eye: [125, 3.7, 113.2],
    look: [97, 4.1, 113],
  },
];
