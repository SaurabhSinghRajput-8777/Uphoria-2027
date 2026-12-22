/* Everything the team may need to change lives in this file.
   Leave a value as '' and the page shows a "coming soon" state instead. */

export type FestEvent = { name: string; about: string; format: string };
export type Book = {
  id: 'music' | 'dance' | 'theatre' | 'fashion' | 'literary' | 'art' | 'media' | 'gaming' | 'comedy';
  title: string;
  line: string;
  events: FestEvent[];
};

export const site = {
  title: 'Uphoria 2027: Some Stories Never End',
  opens: '2027-02-12T00:00:00+05:30',
  closes: '2027-02-15T00:00:00+05:30',
  registerUrl: '', // paste the registration link here
  brochureUrl: '', // put the PDF in public/ and write its path, for example '/uphoria-2027-brochure.pdf'
  sponsorEmail: '', // sponsorship desk email
  stayEmail: '', // accommodation desk email
  instagram: 'https://www.instagram.com/bu_uphoria/',
  linkedin: 'https://www.linkedin.com/school/bennett-university/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Bennett+University+Greater+Noida',
};

// Draft list: names come from Uphoria's earlier editions. Confirm for 2027.
export const books: Book[] = [
  {
    id: 'music',
    title: 'Music',
    line: 'Songs that outlast the night.',
    events: [
      { name: 'Aaroh', about: 'Indian solo singing', format: 'Solo' },
      { name: 'Reverb', about: 'Western solo singing', format: 'Solo' },
      { name: 'Rockmania', about: 'Battle of bands', format: 'Band' },
      { name: 'Mridang', about: 'Solo instrumental', format: 'Solo' },
      { name: 'Raaga Refusion', about: 'Duo instrumental', format: 'Duo' },
      { name: 'Bars Mayhem', about: 'Rap battle', format: 'Solo' },
    ],
  },
  {
    id: 'dance',
    title: 'Dance',
    line: 'Told without a single word.',
    events: [
      { name: 'Groove Wars', about: 'Group dance', format: 'Crew' },
      { name: 'Nrityakala', about: 'Group folk dance', format: 'Crew' },
      { name: 'Chandrakala', about: 'Solo classical and folk', format: 'Solo' },
      { name: 'Kala Sangam', about: 'Duet fusion', format: 'Duo' },
      { name: 'Beat Blitz', about: 'Western solo', format: 'Solo' },
      { name: 'Freestyle Frenzy', about: 'Dance battle', format: 'Crew' },
    ],
  },
  {
    id: 'theatre',
    title: 'Theatre',
    line: 'Two faces, one stage.',
    events: [
      { name: 'Rangmanch', about: 'Stage play', format: 'Team' },
      { name: 'Aagaaz', about: 'Nukkad natak', format: 'Team' },
      { name: 'Abhinay', about: 'Mono act', format: 'Solo' },
      { name: 'Improvleela', about: 'Improv theatre', format: 'Team' },
    ],
  },
  {
    id: 'fashion',
    title: 'Fashion',
    line: 'Make an entrance.',
    events: [
      { name: 'Supernova', about: 'Fashion show', format: 'Team' },
      { name: 'Mr & Ms Uphoria', about: 'Talent hunt', format: 'Solo' },
    ],
  },
  {
    id: 'literary',
    title: 'Literary',
    line: 'Bring the line nobody forgets.',
    events: [
      { name: 'Mehfil-e-Alfaaz', about: 'Hindi poetry', format: 'Solo' },
      { name: 'Bardic Battles', about: 'English poetry slam', format: 'Solo' },
      { name: 'Just A Minute', about: 'Speak for sixty seconds', format: 'Solo' },
      { name: 'Popcorn & Playoffs', about: 'Pop-culture quiz', format: 'Team' },
    ],
  },
  {
    id: 'art',
    title: 'Fine arts',
    line: 'Leave a mark on the wall.',
    events: [
      { name: 'Graffiti Groove', about: 'Graffiti', format: 'Team' },
      { name: 'Doodle Dash', about: 'Doodling', format: 'Solo' },
      { name: 'Sketch Sprint', about: 'Speed sketching', format: 'Solo' },
      { name: 'Mandala Magic', about: 'Mandala art', format: 'Solo' },
      { name: 'Pixel Play', about: 'Digital art', format: 'Solo' },
    ],
  },
  {
    id: 'media',
    title: 'Film & photo',
    line: 'Keep the moment.',
    events: [
      { name: 'Picture Perfect', about: 'Photography', format: 'Solo' },
      { name: 'Reel Rush', about: 'Reel making', format: 'Solo or duo' },
      { name: 'Uphoria Uncut', about: 'Vlogging', format: 'Solo' },
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming',
    line: 'One more round. Always.',
    events: [
      { name: 'Valorant Arena', about: 'Valorant, 5v5', format: 'Squad' },
      { name: 'Battleground Blitz', about: 'BGMI', format: 'Squad' },
      { name: 'FIFA Showdown', about: 'EA FC', format: 'Solo' },
      { name: 'Tekken Showdown', about: 'Tekken 8', format: 'Solo' },
    ],
  },
  {
    id: 'comedy',
    title: 'Comedy',
    line: 'The story they retell on Monday.',
    events: [{ name: 'Comedy Clash', about: 'Stand-up comedy', format: 'Solo' }],
  },
];

export const nights = [
  { day: 'Friday', date: '12', artist: '' },
  { day: 'Saturday', date: '13', artist: '' },
  { day: 'Sunday', date: '14', artist: '' },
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
