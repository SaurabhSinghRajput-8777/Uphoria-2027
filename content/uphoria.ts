/* Everything the team may need to change lives in this file.
   Leave a value as '' and the page shows a "coming soon" state instead. */

export type FestEvent = {
  name: string;
  about: string;
  days: number[];
  from: string;
  to: string;
  venue: string; // not shown in the event lists; the campus tour uses it
  register?: string;
};
export type Book = {
  id: 'music' | 'dance' | 'theatre' | 'fashion' | 'literary' | 'art' | 'media' | 'gaming' | 'comedy';
  title: string;
  line: string;
  events: FestEvent[];
};

/* The university's own details, as printed on bennett.edu.in */
export const university = {
  url: 'https://www.bennett.edu.in/',
  address: ['Bennett University, Plot Nos 8-11, TechZone\u00a0II', 'Greater Noida 201310, Uttar Pradesh, India'],
  phones: ['0120-7199300', '1800-103-8484'], // the second is toll free
  email: 'info@bennett.edu.in',
};

/* The three portraits in the footer. Put the pictures in public/assets/ and write their paths, for example
   '/assets/convener.webp'; upright ones (3 by 4) with the face in the upper half fit best. While a value is '' the page shows where it will go. */
export const conveners = [
  { role: 'Mentor', name: '', phone: '', photo: '' },
  { role: 'Convener', name: '', phone: '', photo: '' },
  { role: 'Co-convener', name: '', phone: '', photo: '' },
];

/* The person to ask about registering for an event */
export const enquiry = { name: '', phone: '' };

export const site = {
  title: 'Uphoria 2027: Some Stories Never End',
  opens: '2027-02-14T00:00:00+05:30',
  closes: '2027-02-17T01:00:00+05:30',
  dates: '14 to 16 February 2027',
  registerUrl: 'https://unstop.com/college-fests/uphoria-2027-bennett-university-bu-greater-noida-587260', // the whole fest on Unstop; each event has its own link below
  brochureUrl: '/uphoria-2027-brochure.pdf', // the file is in public/
  sponsorEmail: '', // sponsorship desk email
  instagram: 'https://www.instagram.com/uphoriabennett/',
  linkedin: 'https://www.linkedin.com/school/bennett-university/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Bennett+University+Greater+Noida',
};

/* An event's own page on Unstop, from the team's sheet "Uphoria'27 Competitions Unstop Links". An event without `register` says it opens soon. */
const unstop = (event: string, id: number) =>
  `https://unstop.com/p/${event}-uphoria-2027-bennett-university-bu-greater-noida-${id}`;

/* From "Events 2027 - Schedule 2027 Final". Times are 24-hour; leave both empty for an all-day event.
   Supernova is printed as "1:00-7:00" there; it is read here as 1 pm to 7 pm. */
export const books: Book[] = [
  {
    id: 'music',
    title: 'Music',
    line: 'Songs that outlast the night.',
    events: [
      {
        name: 'Rockmania',
        about: 'Battle of bands',
        days: [0],
        from: '06:00',
        to: '15:00',
        venue: 'German Hangar',
        register: unstop('rockmania', 1864223),
      },
      {
        name: 'Mridang',
        about: 'Solo instrumental',
        days: [0],
        from: '10:00',
        to: '15:00',
        venue: '103-N-LH',
        register: unstop('mridang', 1864325),
      },
      {
        name: 'Raaga Refusion',
        about: 'Duet instrumental',
        days: [0],
        from: '15:00',
        to: '18:00',
        venue: '102-N-LH',
        register: unstop('raaga-refusion', 1864290),
      },
      {
        name: 'Aaroh',
        about: 'Classical solo singing',
        days: [1],
        from: '10:00',
        to: '17:00',
        venue: '101-P-LH',
        register: unstop('aaroh', 1864150),
      },
      {
        name: 'Reverb',
        about: 'Western solo singing',
        days: [1],
        from: '10:00',
        to: '15:00',
        venue: '102-P-LH',
        register: unstop('reverb', 1864188),
      },
      {
        name: 'Bars Mayhem',
        about: 'Solo rap',
        days: [1],
        from: '10:00',
        to: '15:00',
        venue: '101-N-LH',
        register: unstop('bars-mayhem', 1864257),
      },
    ],
  },
  {
    id: 'dance',
    title: 'Dance',
    line: 'Told without a single word.',
    events: [
      {
        name: 'Chandrakala',
        about: 'Solo classical and folk',
        days: [0],
        from: '10:00',
        to: '16:30',
        venue: 'Melting Pot Stage',
        register: unstop('chandrakala', 1869534),
      },
      {
        name: 'Nrityakala',
        about: 'Group classical and folk',
        days: [0],
        from: '10:00',
        to: '14:00',
        venue: 'C5 Stage',
        register: unstop('nrityakala', 1869570),
      },
      {
        name: 'Kala Sangam',
        about: 'Duet fusion',
        days: [0],
        from: '12:00',
        to: '16:00',
        venue: 'Melting Pot Stage',
        register: unstop('kala-sangam', 1869575),
      },
      {
        name: 'Groove Wars',
        about: 'Western group dance',
        days: [2],
        from: '10:00',
        to: '17:00',
        venue: 'C5 Stage',
        register: unstop('groove-wars', 1869669),
      },
      {
        name: 'Beat Blitz',
        about: 'Western solo dance',
        days: [2],
        from: '10:00',
        to: '17:00',
        venue: 'Melting Pot Stage',
        register: unstop('beat-blitz', 1869739),
      },
      {
        name: 'Freestyle Frenzy',
        about: 'Group battle',
        days: [2],
        from: '10:00',
        to: '18:00',
        venue: 'Basketball Court',
        register: unstop('freestyle-frenzy', 1869777),
      },
    ],
  },
  {
    id: 'theatre',
    title: 'Theatre',
    line: 'Two faces, one stage.',
    events: [
      {
        name: 'Rangmanch',
        about: 'Stage play',
        days: [1],
        from: '06:00',
        to: '18:00',
        venue: '103-N-LH',
        register: unstop('rangmanch', 1865246),
      },
      {
        name: 'Aagaaz',
        about: 'Street play',
        days: [1],
        from: '09:00',
        to: '17:00',
        venue: 'Melting Pot (Sitting Area)',
        register: unstop('aagaaz', 1864710),
      },
      {
        name: 'Abhinay',
        about: 'Mono act',
        days: [1],
        from: '10:00',
        to: '17:00',
        venue: '102-N-LH',
        register: unstop('abhinay', 1864930),
      },
      {
        name: 'Improvleela',
        about: 'Improv',
        days: [1],
        from: '10:00',
        to: '16:00',
        venue: '104-N-LH',
        register: unstop('improvleela', 1864976),
      },
    ],
  },
  {
    id: 'fashion',
    title: 'Fashion',
    line: 'Make an entrance.',
    events: [
      {
        name: 'Supernova',
        about: 'Fashion show',
        days: [1],
        from: '13:00',
        to: '19:00',
        venue: 'German Hangar',
        register: unstop('supernova', 1868697),
      },
      {
        name: 'Mr. Ms. Uphoria',
        about: 'Talent hunt',
        days: [1],
        from: '13:00',
        to: '18:00',
        venue: 'C5 Stage',
        register: unstop('mr-ms-uphoria', 1868700),
      },
      {
        name: 'Cosplay Couture',
        about: 'Cosplay',
        days: [2],
        from: '12:00',
        to: '17:00',
        venue: '103-N-LH',
        register: unstop('cosplay-coutore', 1864988),
      },
    ],
  },
  {
    id: 'literary',
    title: 'Literary',
    line: 'Bring the line nobody forgets.',
    events: [
      {
        name: 'Bardic Battles',
        about: 'English poetry',
        days: [2],
        from: '10:00',
        to: '14:00',
        venue: '104-N-LH',
        register: unstop('bardic-battles', 1868684),
      },
      {
        name: 'Mehfil-E-Alfaaz',
        about: 'Hindi poetry',
        days: [2],
        from: '10:00',
        to: '14:00',
        venue: '010-N-CC',
        register: unstop('mehfil-e-alfaaz', 1868689),
      },
      {
        name: 'JAM (Just a Minute)',
        about: 'Speak for a minute',
        days: [2],
        from: '12:00',
        to: '17:00',
        venue: '102-N-LH',
        register: unstop('jam-just-a-minute', 1868692),
      },
    ],
  },
  {
    id: 'art',
    title: 'Fine arts',
    line: 'Leave a mark on the wall.',
    events: [
      {
        name: 'Mandala Magic',
        about: 'Mandala art',
        days: [2],
        from: '10:00',
        to: '17:00',
        venue: '103-B-LA',
        register: unstop('mandala-magic', 1869616),
      },
      {
        name: 'Tote-ally Painted',
        about: 'Tote bag painting',
        days: [2],
        from: '10:00',
        to: '17:00',
        venue: 'Melting Pot (Sitting Area)',
        register: unstop('tote-ally-painted', 1869634),
      },
      {
        name: 'Sketch Sprint',
        about: 'Sketching',
        days: [2],
        from: '12:00',
        to: '18:00',
        venue: '102-B-LH',
        register: unstop('sketch-sprint', 1869624),
      },
      {
        name: 'Paint a Pal',
        about: 'Body painting',
        days: [2],
        from: '12:00',
        to: '18:00',
        venue: 'Melting Pot (Sitting Area)',
        register: unstop('paint-a-pal', 1869645),
      },
    ],
  },
  {
    id: 'media',
    title: 'Film & photo',
    line: 'Keep the moment.',
    events: [
      {
        name: 'Cineblitz',
        about: 'Cinema, film and entertainment quiz',
        days: [2],
        from: '12:00',
        to: '16:00',
        venue: '101-N-LH',
        register: unstop('cineblitz', 1869658),
      },
      {
        name: 'Reel Rush',
        about: 'Reel making',
        days: [0, 1, 2],
        from: '',
        to: '',
        venue: '211-A-CC',
        register: unstop('reel-rush', 1869782),
      },
      {
        name: 'Picture Perfect',
        about: 'Photography',
        days: [0, 1, 2],
        from: '',
        to: '',
        venue: '210-A-CC',
        register: unstop('picture-perfect', 1869789),
      },
      // Uphoria Uncut is still waiting for approval on Unstop. Once it is live, add register: unstop('uphoria-uncut', 1868680)
      { name: 'Uphoria Uncut', about: 'Vlogging', days: [0, 1, 2], from: '', to: '', venue: '212-A-TR' },
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming',
    line: 'One more round. Always.',
    events: [
      {
        name: 'Tekken Showdown',
        about: 'Tekken',
        days: [0],
        from: '10:00',
        to: '17:00',
        venue: 'Bennett Hatchery',
        register: unstop('tekken-showdown', 1864992),
      },
      {
        name: 'Battleground Blitz',
        about: 'BGMI',
        days: [0],
        from: '10:00',
        to: '17:00',
        venue: '301-A-LH',
        register: unstop('battleground-blitz', 1864999),
      },
      {
        name: 'FIFA Showdown',
        about: 'FIFA',
        days: [0],
        from: '10:00',
        to: '17:00',
        venue: 'Bennett Hatchery',
        register: unstop('fifa-showdown', 1865176),
      },
    ],
  },
  {
    id: 'comedy',
    title: 'Comedy',
    line: 'The story they retell on Monday.',
    events: [
      {
        name: 'Comedy Clash',
        about: 'Stand-up comedy',
        days: [0],
        from: '10:00',
        to: '14:00',
        venue: '104-N-LH',
        register: unstop('comedy-clash', 1868693),
      },
    ],
  },
];

// The artist reveal: six this year. Write a name here once it is public and it appears under that artist's light.
export const artists = [{ name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }];

// The three days, in order. An event's `days` point into this list. Add an artist's name to `artist` once announced.
export const days = [
  {
    day: 'Sunday',
    date: '14',
    artist: '',
    night: [
      { name: 'Prom night', about: 'Main stage', from: '21:00', to: '21:30' },
      { name: 'Short movie', about: 'Main stage', from: '21:30', to: '21:45' },
      { name: 'Artist', about: 'Main stage', from: '22:00', to: '23:30' },
      { name: 'Artist', about: 'Main stage', from: '23:30', to: '00:45' },
    ],
  },
  {
    day: 'Monday',
    date: '15',
    artist: '',
    night: [
      { name: 'Percussion', about: 'Main stage', from: '20:00', to: '21:00' },
      { name: 'DJ', about: 'Main stage', from: '21:30', to: '23:00' },
      { name: 'Artist', about: 'Main stage', from: '23:30', to: '01:30' },
    ],
  },
  {
    day: 'Tuesday',
    date: '16',
    artist: '',
    night: [
      { name: 'DJ', about: 'Main stage', from: '21:00', to: '22:30' },
      { name: 'Artist', about: 'Main stage', from: '23:30', to: '01:00' },
    ],
  },
];

/* The photo row on the home page and the round wall on About. The names and years are those of the line-ups in the brochure.
   `artist` prints the name and the year on the picture. The files in photos/artists/ are cut-outs, 525 by 700, and get a stage behind them.
   Those in photos/fest/ are printed in the red of the artist cards; the same photos in colour are in art/photos-in-colour/. */
export type Photo = { file: string; caption: string; width: number; artist?: string; year?: number };
const star = (file: string, artist: string, year: number): Photo => ({
  file: `artists/${file}`,
  caption: `${artist}, Uphoria ${year}`,
  width: 525,
  artist,
  year,
});
export const photos: Photo[] = [
  star('harrdy-sandhu', 'Harrdy Sandhu', 2026),
  { file: 'fest/lasers', caption: 'Lights over the crowd', width: 1201 },
  star('salim-sulaiman', 'Salim Sulaiman', 2025),
  { file: 'fest/hands-up', caption: 'Front row, hands up', width: 1053 },
  star('shruti-dhasmana', 'Shruti Dhasmana', 2026),
  { file: 'fest/blue-stage', caption: 'A singer on the main stage', width: 1053 },
  star('bismil-live', 'Bismil Live', 2026),
  { file: 'fest/red-dress', caption: 'Dancers on stage', width: 1053 },
  star('akhil-sachdeva', 'Akhil Sachdeva', 2025),
  { file: 'fest/akhil-stage', caption: 'Akhil Sachdeva on the main stage', width: 805 },
  star('ahsaas-boys', 'Ahsaas Boys', 2026),
  { file: 'fest/green-light', caption: 'A flute solo on stage', width: 1050 },
  star('dj-kashish', 'DJ Kashish', 2026),
  { file: 'fest/silver-suit', caption: 'A singer under the stage lights', width: 524 },
  star('d3va', 'D3VA', 2025),
  { file: 'fest/lift', caption: 'A lift in the group dance', width: 1052 },
  star('dj-sahib', 'DJ Sahib', 2026),
  { file: 'fest/singer-smile', caption: 'A singer smiles at the crowd', width: 944 },
  star('bang-it-paaji', 'Bang It Paaji', 2026),
  { file: 'fest/classical', caption: 'A classical dancer', width: 455 },
  star('anupam-live', 'Anupam Live', 2025),
  { file: 'fest/red-kurta', caption: 'A singer talks to the crowd', width: 1053 },
  star('dj-karmari', 'DJ Karmari', 2026),
  { file: 'shaan-24', caption: 'Shaan, Uphoria 2024', width: 560, artist: 'Shaan', year: 2024 },
  star('akash', 'Akash', 2025),
  star('dj-asar', 'DJ Asar', 2025),
];

export const stayFacts = [
  { title: 'Who', text: 'All UPHORIA participants who want to attend pro night.', announced: true },
  { title: 'Where', text: 'An off-campus hostel, with a shuttle to campus.', announced: true },
  { title: 'Price', text: '₹1,200 per day, or ₹3,600 for all three days.', announced: true },
  { title: 'Stay', text: '14 to 16 February. One day or all three.', announced: true },
];

/* The doors on the Accommodation page. Prices and rules are those on Unstop. */
export const rooms = [
  { day: 'Sunday', date: '14', name: '14 February', price: '₹1,200', book: unstop('accommodation-day-1', 1888502) },
  {
    day: 'Monday',
    date: '15',
    name: '15 February',
    price: '₹1,200',
    book: unstop('accommodation-day-1-duplicate', 1888535),
  }, // day 2, despite its address
  { day: 'Tuesday', date: '16', name: '16 February', price: '₹1,200', book: unstop('accommodation-day-3', 1888536) },
  {
    day: 'All three days',
    date: '14 to 16',
    name: 'all three days',
    price: '₹3,600',
    book: unstop('accommodation-all-days', 1888537),
  },
];
export const roomRules = [
  {
    title: 'The shuttle',
    text: 'It runs between the campus and the hostel. Everyone who books gets the timings. If you miss it, you arrange your own ride.',
  },
  {
    title: 'Before you pay',
    text: 'The fee can’t be refunded or passed on to someone else. Accommodation depends on availability.',
  },
  { title: 'At the hostel', text: 'Hostel rules apply. Tobacco, vapes, alcohol and drugs are strictly prohibited.' },
];

/* The Sponsorship page. When a partner is confirmed, add it to `names` as { name: 'Brand', logo: '/assets/partners/brand.webp',
   url: 'https://...' } (logo and url can stay ''). White or transparent logos fit best. An empty list shows "To be announced". */
export type Partner = { name: string; logo: string; url: string };
export const partners: { role: string; about: string; names: Partner[] }[] = [
  {
    role: 'Title Partner',
    about: 'Put your brand at the heart of UPHORIA 2027, across the festival’s biggest moments.',
    names: [],
  },
  {
    role: 'Night Partner',
    about: 'Associate your brand with an unforgettable evening of music and celebration.',
    names: [],
  },
  {
    role: 'Event Partner',
    about: 'Champion talent, creativity and competition across our diverse events.',
    names: [],
  },
  {
    role: 'Campus Stalls',
    about: 'Take your brand directly to the crowd through on-campus experiences and engagement.',
    names: [],
  },
  {
    role: 'Hospitality Partner',
    about: 'Be part of the experience that welcomes and hosts our artists, guests, and participants.',
    names: [],
  },
  {
    role: 'Media Partner',
    about: 'Take the UPHORIA story beyond campus and into a wider world.',
    names: [],
  },
];

/* The brands on page 16 of the brochure, "Past sponsors", in its order. Each logo is public/assets/partners/past/<file>.webp, 360 by 192 on white. */
export const pastSponsors = [
  { file: 'shein', name: 'SHEIN' },
  { file: 'monster-energy', name: 'Monster Energy' },
  { file: 'bisleri', name: 'Bisleri' },
  { file: '4700bc', name: '4700BC' },
  { file: 'campa', name: 'Campa' },
  { file: 'pulse', name: 'Pulse' },
  { file: 'secret-temptation', name: 'Secret Temptation' },
  { file: 'gaana', name: 'Gaana' },
  { file: 'safar', name: 'Safar' },
  { file: 'sk-printing-press', name: 'SK Printing Press' },
  { file: 'krafton', name: 'Krafton India Esports' },
  { file: 'unstop', name: 'Unstop' },
  { file: 'cornitos', name: 'Cornitos' },
  { file: 'dineout', name: 'Dineout' },
  { file: 'carnival-group', name: 'Carnival Group' },
  { file: 'hoverrobotix', name: 'hoverRobotix' },
  { file: 'smaaash', name: 'Smaaash' },
  { file: 'easemytrip', name: 'EaseMyTrip' },
  { file: 'burger-king', name: 'Burger King' },
  { file: 'qadira', name: 'Qadira' },
  { file: 'lakme', name: 'Lakmé' },
  { file: 'pepsi', name: 'Pepsi' },
  { file: 'ayesha', name: 'Ayesha' },
  { file: 'dhobi-clinic', name: 'Dhobi Clinic' },
  { file: 'microsoft', name: 'Microsoft' },
  { file: 'mankind', name: 'Mankind' },
  { file: 'paytm', name: 'Paytm' },
  { file: 'hurricane', name: 'Hurricane' },
  { file: 'mirchi', name: 'Mirchi' },
  { file: 'redtape', name: 'Red Tape' },
  { file: 'bajaj-sports', name: 'Bajaj Sports' },
  { file: 'macaso', name: 'Macaso' },
  { file: 'ayouth-veda', name: 'Ayouth Veda' },
  { file: 'garnier', name: 'Garnier' },
  { file: 'dominos', name: 'Domino’s' },
  { file: 'red-bull', name: 'Red Bull' },
  { file: 'radisson-blu', name: 'Radisson Blu Greater Noida' },
  { file: 'keventers', name: 'Keventers' },
  { file: 'mccain', name: 'McCain' },
  { file: 'add-gel', name: 'Add Gel' },
];
