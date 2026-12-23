/* Everything the team may need to change lives in this file.
   Leave a value as '' and the page shows a "coming soon" state instead. */

export type FestEvent = {
  name: string;
  about: string;
  days: number[];
  from: string;
  to: string;
  venue: string;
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
  address: ['Bennett University, Plot Nos 8-11, TechZone II', 'Greater Noida 201310, Uttar Pradesh, India'],
  phones: ['0120-7199300', '1800-103-8484'], // the second is toll free
  email: 'info@bennett.edu.in',
};

/* The books above the footer. Put photos in public/team/ and write the path, for example '/team/mentor.webp'.
   Until a person is filled in, their book shows an empty slot. */
export type Person = { role: string; name: string; about: string; photo: string; phone: string; email: string };
export const team: Person[] = [
  { role: 'Mentor', name: '', about: '', photo: '', phone: '', email: '' },
  { role: 'Convener', name: '', about: '', photo: '', phone: '', email: '' },
  { role: 'Co-convener', name: '', about: '', photo: '', phone: '', email: '' },
];

export const site = {
  title: 'Uphoria 2027: Some Stories Never End',
  opens: '2027-02-14T00:00:00+05:30',
  closes: '2027-02-17T01:00:00+05:30',
  dates: '14 to 16 February 2027',
  registerUrl: '', // paste the registration link here; an event with its own form gets register: 'https://...' in the list below
  brochureUrl: '', // put the PDF in public/ and write its path, for example '/uphoria-2027-brochure.pdf'
  sponsorEmail: '', // sponsorship desk email
  stayEmail: '', // accommodation desk email
  instagram: 'https://www.instagram.com/bu_uphoria/',
  linkedin: 'https://www.linkedin.com/school/bennett-university/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Bennett+University+Greater+Noida',
};

/* From "Events 2027 - Schedule 2027 Final". Times are 24-hour; leave both empty for an all-day event.
   Supernova is printed as "1:00-7:00" there; it is read here as 1 pm to 7 pm. */
export const books: Book[] = [
  {
    id: 'music',
    title: 'Music',
    line: 'Songs that outlast the night.',
    events: [
      { name: 'Rockmania', about: 'Battle of bands', days: [0], from: '06:00', to: '15:00', venue: 'German Hangar' },
      { name: 'Mridang', about: 'Solo instrumental', days: [0], from: '10:00', to: '15:00', venue: '103-N-LH' },
      { name: 'Raaga Refusion', about: 'Duet instrumental', days: [0], from: '15:00', to: '18:00', venue: '102-N-LH' },
      { name: 'Aaroh', about: 'Classical solo singing', days: [1], from: '10:00', to: '17:00', venue: '101-P-LH' },
      { name: 'Reverb', about: 'Western solo singing', days: [1], from: '10:00', to: '15:00', venue: '102-P-LH' },
      { name: 'Bars Mayhem', about: 'Solo rap', days: [1], from: '10:00', to: '15:00', venue: '101-N-LH' },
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
      },
      {
        name: 'Nrityakala',
        about: 'Group classical and folk',
        days: [0],
        from: '10:00',
        to: '14:00',
        venue: 'C5 Stage',
      },
      { name: 'Kala Sangam', about: 'Duet fusion', days: [0], from: '12:00', to: '16:00', venue: 'Melting Pot Stage' },
      { name: 'Groove Wars', about: 'Western group dance', days: [2], from: '10:00', to: '17:00', venue: 'C5 Stage' },
      {
        name: 'Beat Blitz',
        about: 'Western solo dance',
        days: [2],
        from: '10:00',
        to: '17:00',
        venue: 'Melting Pot Stage',
      },
      {
        name: 'Freestyle Frenzy',
        about: 'Group battle',
        days: [2],
        from: '10:00',
        to: '18:00',
        venue: 'Basketball Court',
      },
    ],
  },
  {
    id: 'theatre',
    title: 'Theatre',
    line: 'Two faces, one stage.',
    events: [
      { name: 'Rangmanch', about: 'Stage play', days: [1], from: '06:00', to: '18:00', venue: '103-N-LH' },
      {
        name: 'Aagaaz',
        about: 'Street play',
        days: [1],
        from: '09:00',
        to: '17:00',
        venue: 'Melting Pot (Sitting Area)',
      },
      { name: 'Abhinay', about: 'Mono act', days: [1], from: '10:00', to: '17:00', venue: '102-N-LH' },
      { name: 'Improvleela', about: 'Improv', days: [1], from: '10:00', to: '16:00', venue: '104-N-LH' },
    ],
  },
  {
    id: 'fashion',
    title: 'Fashion',
    line: 'Make an entrance.',
    events: [
      { name: 'Supernova', about: 'Fashion show', days: [1], from: '13:00', to: '19:00', venue: 'German Hangar' },
      { name: 'Mr. Ms. Uphoria', about: 'Talent hunt', days: [1], from: '13:00', to: '18:00', venue: 'C5 Stage' },
      { name: 'Cosplay Couture', about: 'Cosplay', days: [2], from: '12:00', to: '17:00', venue: '103-N-LH' },
    ],
  },
  {
    id: 'literary',
    title: 'Literary',
    line: 'Bring the line nobody forgets.',
    events: [
      { name: 'Bardic Battles', about: 'English poetry', days: [2], from: '10:00', to: '14:00', venue: '104-N-LH' },
      { name: 'Mehfil-E-Alfaaz', about: 'Hindi poetry', days: [2], from: '10:00', to: '14:00', venue: '010-N-CC' },
      {
        name: 'JAM (Just a Minute)',
        about: 'Speak for a minute',
        days: [2],
        from: '12:00',
        to: '17:00',
        venue: '102-N-LH',
      },
    ],
  },
  {
    id: 'art',
    title: 'Fine arts',
    line: 'Leave a mark on the wall.',
    events: [
      { name: 'Mandala Magic', about: 'Mandala art', days: [2], from: '10:00', to: '17:00', venue: '103-B-LA' },
      {
        name: 'Tote-ally Painted',
        about: 'Tote bag painting',
        days: [2],
        from: '10:00',
        to: '17:00',
        venue: 'Melting Pot (Sitting Area)',
      },
      { name: 'Sketch Sprint', about: 'Sketching', days: [2], from: '12:00', to: '18:00', venue: '102-B-LH' },
      {
        name: 'Paint a Pal',
        about: 'Body painting',
        days: [2],
        from: '12:00',
        to: '18:00',
        venue: 'Melting Pot (Sitting Area)',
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
      },
      { name: 'Reel Rush', about: 'Reel making', days: [0, 1, 2], from: '', to: '', venue: '211-A-CC' },
      { name: 'Picture Perfect', about: 'Photography', days: [0, 1, 2], from: '', to: '', venue: '210-A-CC' },
      { name: 'Uphoria Uncut', about: 'Vlogging', days: [0, 1, 2], from: '', to: '', venue: '212-A-TR' },
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming',
    line: 'One more round. Always.',
    events: [
      { name: 'Tekken Showdown', about: 'Tekken', days: [0], from: '10:00', to: '17:00', venue: 'Bennett Hatchery' },
      { name: 'Battleground Blitz', about: 'BGMI', days: [0], from: '10:00', to: '17:00', venue: '301-A-LH' },
      { name: 'FIFA Showdown', about: 'FIFA', days: [0], from: '10:00', to: '17:00', venue: 'Bennett Hatchery' },
    ],
  },
  {
    id: 'comedy',
    title: 'Comedy',
    line: 'The story they retell on Monday.',
    events: [
      { name: 'Comedy Clash', about: 'Stand-up comedy', days: [0], from: '10:00', to: '14:00', venue: '104-N-LH' },
    ],
  },
];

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

// Photos: uphoria.co.in and Times of Bennett. Get the team's OK before going public.
export const photos = [
  { file: 'guitar-24', caption: 'On stage, 2024', width: 560 },
  { file: 'dance-26', caption: 'Group dance, 2026', width: 860 },
  { file: 'fashion-24', caption: 'Fashion show, 2024', width: 560 },
  { file: 'crowd-24', caption: 'Front row, 2024', width: 900 },
  { file: 'singer-26', caption: 'Singer, 2026', width: 560 },
  { file: 'hands-25', caption: 'Hands up, 2025', width: 860 },
  { file: 'shaan-24', caption: 'Shaan, 2024', width: 560 },
  { file: 'hangar-26', caption: 'Main stage, 2026', width: 900 },
  { file: 'costume-26', caption: 'In costume, 2026', width: 560 },
  { file: 'dance-20', caption: 'On stage, 2020', width: 860 },
];

// Draft partner types.
export const partners = [
  { name: 'Title partner', about: 'Your name beside ours, everywhere the fest appears.' },
  { name: 'Night partner', about: 'Own one of the three evenings on the main stage.' },
  { name: 'Event partner', about: 'Back a competition, from the first round to the prize.' },
  { name: 'Campus stalls', about: 'Food, fashion and games where the crowd walks.' },
  { name: 'Hospitality', about: 'Look after artists, guests and visiting teams.' },
  { name: 'Media partner', about: 'Carry the story beyond the campus.' },
];

export const stayFacts = [
  { title: 'Who', text: 'Outstation participants with a college ID', announced: true },
  { title: 'Where', text: 'On campus, subject to availability', announced: true },
  { title: 'Price', text: 'To be announced', announced: false },
  { title: 'Check-in', text: 'To be announced', announced: false },
];
