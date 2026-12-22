/* Uphoria 2027: everything the team may need to change lives here.
   Leave a value as '' and the page shows an honest "coming soon" state instead. */
window.UPHORIA = {
  opens: '2027-02-12T00:00:00+05:30',
  closes: '2027-02-15T00:00:00+05:30',

  registerUrl: '',        // paste the registration link here
  brochureUrl: '',        // e.g. 'assets/uphoria-2027-brochure.pdf'
  instagram: 'https://www.instagram.com/bu_uphoria/',
  linkedin: 'https://www.linkedin.com/school/bennett-university/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Bennett+University+Greater+Noida',
  sponsorEmail: '',       // sponsorship desk email
  stayEmail: '',          // accommodation desk email

  // Draft list: names come from Uphoria's earlier editions. Confirm for 2027.
  events: [
    { id: 'music', title: 'Music', line: 'Songs that outlast the night.', list: [
      ['Aaroh', 'Indian solo singing', 'Solo'], ['Reverb', 'Western solo singing', 'Solo'], ['Rockmania', 'Battle of bands', 'Band'],
      ['Mridang', 'Solo instrumental', 'Solo'], ['Raaga Refusion', 'Duo instrumental', 'Duo'], ['Bars Mayhem', 'Rap battle', 'Solo']] },
    { id: 'dance', title: 'Dance', line: 'Told without a single word.', list: [
      ['Groove Wars', 'Group dance', 'Crew'], ['Nrityakala', 'Group folk dance', 'Crew'], ['Chandrakala', 'Solo classical and folk', 'Solo'],
      ['Kala Sangam', 'Duet fusion', 'Duo'], ['Beat Blitz', 'Western solo', 'Solo'], ['Freestyle Frenzy', 'Dance battle', 'Crew']] },
    { id: 'theatre', title: 'Theatre', line: 'Two faces, one stage.', list: [
      ['Rangmanch', 'Stage play', 'Team'], ['Aagaaz', 'Nukkad natak', 'Team'], ['Abhinay', 'Mono act', 'Solo'], ['Improvleela', 'Improv theatre', 'Team']] },
    { id: 'fashion', title: 'Fashion', line: 'Make an entrance.', list: [
      ['Supernova', 'Fashion show', 'Team'], ['Mr & Ms Uphoria', 'Talent hunt', 'Solo']] },
    { id: 'literary', title: 'Literary', line: 'Bring the line nobody forgets.', list: [
      ['Mehfil-e-Alfaaz', 'Hindi poetry', 'Solo'], ['Bardic Battles', 'English poetry slam', 'Solo'], ['Just A Minute', 'Speak for sixty seconds', 'Solo'],
      ['Popcorn & Playoffs', 'Pop-culture quiz', 'Team']] },
    { id: 'art', title: 'Fine arts', line: 'Leave a mark on the wall.', list: [
      ['Graffiti Groove', 'Graffiti', 'Team'], ['Doodle Dash', 'Doodling', 'Solo'], ['Sketch Sprint', 'Speed sketching', 'Solo'],
      ['Mandala Magic', 'Mandala art', 'Solo'], ['Pixel Play', 'Digital art', 'Solo']] },
    { id: 'media', title: 'Film & photo', line: 'Keep the moment.', list: [
      ['Picture Perfect', 'Photography', 'Solo'], ['Reel Rush', 'Reel making', 'Solo or duo'], ['Uphoria Uncut', 'Vlogging', 'Solo']] },
    { id: 'gaming', title: 'Gaming', line: 'One more round. Always.', list: [
      ['Valorant Arena', 'Valorant, 5v5', 'Squad'], ['Battleground Blitz', 'BGMI', 'Squad'], ['FIFA Showdown', 'EA FC', 'Solo'], ['Tekken Showdown', 'Tekken 8', 'Solo']] },
    { id: 'comedy', title: 'Comedy', line: 'The story they retell on Monday.', list: [
      ['Comedy Clash', 'Stand-up comedy', 'Solo']] },
  ],

  nights: [
    { day: 'Friday', date: '12', artist: '' },
    { day: 'Saturday', date: '13', artist: '' },
    { day: 'Sunday', date: '14', artist: '' },
  ],

  // Photos: uphoria.co.in and Times of Bennett. Get the team's OK before going public.
  photos: [
    ['guitar-24', 'On stage, 2024', 560], ['dance-26', 'Group dance, 2026', 860], ['fashion-24', 'Fashion show, 2024', 560], ['crowd-24', 'Front row, 2024', 900],
    ['singer-26', 'Singer, 2026', 560], ['hands-25', 'Hands up, 2025', 860], ['shaan-24', 'Shaan, 2024', 560], ['hangar-26', 'Main stage, 2026', 900],
    ['costume-26', 'In costume, 2026', 560], ['dance-20', 'On stage, 2020', 860],
  ],

  partners: [
    ['Title partner', 'Your name beside ours, everywhere the fest appears.'],
    ['Night partner', 'Own one of the three evenings on the main stage.'],
    ['Event partner', 'Back a competition, from the first round to the prize.'],
    ['Campus stalls', 'Food, fashion and games where the crowd walks.'],
    ['Hospitality', 'Look after artists, guests and visiting teams.'],
    ['Media partner', 'Carry the story beyond the campus.'],
  ],
};
