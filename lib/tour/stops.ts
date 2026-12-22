import { books, days } from '@/content/uphoria';

type Point = [x: number, y: number, z: number];
export type Stop = {
  id: string;
  title: string;
  text: string;
  events: string[];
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
    title: 'Gate 1',
    text: 'Every guest walks in under this sign. From here, follow the white thread.',
    events: [],
    eye: [-40, 3.4, 109],
    look: [0, 8.5, 113.5],
    narrow: [-54, 3.6, 110],
  },
  {
    id: 'blocks',
    title: 'N and P blocks',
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
    title: 'A-B plaza',
    text: 'The middle of campus, where one open book lets its pages go.',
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
    title: 'Food street',
    text: 'Stalls, long tables and lights overhead. The place everyone comes back to between events.',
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
    text: 'An open-air stage between the hostels, with windows all around for balconies.',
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
    title: 'Partner lawn',
    text: 'Our idea for brand stalls: a lit lawn on the way to every hostel, with your name on the front.',
    events: [],
    via: [[424, 9, 110]],
    eye: [421, 3.6, 132],
    look: [420, 6, 170],
  },
  {
    id: 'main',
    title: 'Main stage',
    text: 'Three nights inside the German Hangar. Walk in through the main door and the stage is straight ahead.',
    events: [...at(/^German/), ...new Set(days.flatMap((d) => d.night.map((n) => n.name)))],
    via: [
      [420, 34, 126],
      [384, 62, 128],
      [300, 52, 122],
      [232, 18, 112],
      [203, 4.4, 113],
      [183, 2.7, 113.3],
      [160, 3.2, 113.3],
    ],
    eye: [125, 3.7, 113.2],
    look: [97, 4.1, 113],
  },
];
