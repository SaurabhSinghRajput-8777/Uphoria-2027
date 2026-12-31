/* The page of each competition, from the team's Word documents for Unstop ("UNSTOP EVENTS CONTENT"). The key is the event's name in the
   address, /events/<key>. Days, times and links are in uphoria.ts. Notes meant for the organisers were left out. */
export type EventDetail = {
  fee: string;
  team: string;
  mode: string;
  duration?: string; // how long the event runs, where the club has said
  about: string[];
  rounds: { title: string; text: string; points: string[] }[];
  rules: { title: string; items: string[] }[];
  judging: { name: string; marks?: number; percent?: number; text: string; head?: boolean }[];
  prizes: { place: string; prize: string; also: string }[]; // named, ordered and priced as on the event's Unstop page
  close: string;
};
export const eventDetails: Record<string, EventDetail> = {
  rockmania: {
    fee: '₹2,099',
    team: '4 to 10 members',
    mode: 'Offline',
    about: [
      'Rockmania is the ultimate inter-college battle of the bands, where raw talent, loud guitars and thunderous drums take over the stage.',
      'Bands from colleges across the region compete for the top spot with a blend of original compositions and electrifying covers across rock, metal, alternative and fusion genres.',
      'With a live crowd, a full professional sound setup and a high-energy atmosphere, Rockmania promises an unforgettable night of music that celebrates the spirit of live performance and leaves a lasting impression on every musician and listener present.',
    ],
    rounds: [
      {
        title: 'Battle of the Bands',
        text: '35 minutes per band: 10 minutes for setup and sound check and up to 25 minutes of performance',
        points: [
          'Each band gets 35 minutes on stage: 10 minutes for setup and sound check, and up to 25 minutes of performance.',
          'The performance order will be decided by lottery.',
          'Judges will score each band on the judging criteria below, and the highest total score wins. Ties will be broken by the Stage Presence score.',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Team Limit is minimum 4 and maximum 10 members per band, inclusive of vocalists, instrumentalists and any additional performers.',
          'Open theme. Bands may perform rock, metal, alternative, fusion or any rock-based genre, and must stick to their chosen theme throughout the performance.',
          'Each band gets a maximum of 25 minutes of performance and 10 minutes of sound check. A penalty of 5 points will be deducted for every 2 minutes over the time limit, and the sound will be cut once a band exceeds the limit by 5 minutes.',
          'Registration Fee is ₹2,099. (strictly non-refundable and non-transferable).',
          'Bands must bring their own instruments (except the backline provided by the college), costumes and makeup.',
          'External help in any form, whether composition, arrangement, performance or styling, is strictly prohibited and will result in disqualification.',
          'Any form of obscenity will lead to immediate disqualification.',
          'Use of fluids, flames, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'Backing tracks and pre-recorded vocals are not allowed. All vocals and instruments must be performed live (a sequencer or click track is allowed with prior permission).',
          'The backdrop video for the performance (if any) should be submitted to our team 7 days prior to the competition in .mp4 format only (the exact date will be specified by the organizing team). No change in the backdrop video will be entertained post that time.',
          'All slot allocations will be done through a lottery system.',
          'Participants must be current college students.',
          'Teams must follow the time limits and stick to their chosen theme; failing to do so will attract the penalties mentioned above.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Being an inter-collegiate festival, external help in any form, whether composition, arrangement, performance or styling, is strictly forbidden. If brought to the notice of the coordinators, the team stands disqualified.',
          'Teams are responsible for their own instruments (except the backline provided), costumes, makeup and background music. No last-minute requests for requirements will be provided by the organising committee.',
          'Teams must make specific demands regarding lights or smoke (if any) in advance, in documented format by mail, and should keep a printed copy to avoid last-minute hassles.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All teams must arrive at least 2 hours before the competition. Late entry will not be allowed, and participation will be cancelled.',
          'Participants must use their own props and instruments (except the backline provided). Any other requests will not be entertained.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking, e-cigarettes and vaping are strictly prohibited on campus. Violation will lead to immediate disqualification.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Each team must submit a list of all band members (with their instruments) at least 7 days before the fest. Bands performing an original composition must also submit its lyric sheet by the same date (the exact date will be specified by the organising team).',
          'The backdrop video (if any) must be submitted in .mp3 / .mp4 format only, by the date specified by the organizing team (at least 7 days prior to the fest).',
          'Bands must bring their own guitars, basses, pedals, cables and sticks, along with drum pedals if they wish to use double bass. Only the backline listed below will be provided.',
          'Backline provided by the college will be - Backline: 1 drum kit (with cymbals), drum mics, 2 keyboard stand, 1-2 tables (in case of any other instruments like table), 2 mic stands, 6 wired mics.',
        ],
      },
    ],
    judging: [
      { name: 'Musicianship and Technical Skill', marks: 10, text: 'Instrumental proficiency and accuracy.' },
      { name: 'Vocals', marks: 10, text: 'Pitch, control, tone and range.' },
      { name: 'Stage Presence', marks: 10, text: 'Energy, confidence and crowd connect.' },
      { name: 'Synchronisation and Coordination', marks: 10, text: 'Tightness of the band as a unit.' },
      { name: 'Originality and Creativity', marks: 10, text: 'Composition, arrangement and uniqueness.' },
      { name: 'Song Selection and Adherence to Time', marks: 10, text: 'Suitability of the set and time management.' },
      { name: 'Crowd Engagement', marks: 10, text: 'Overall impact on the crowd.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹20,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹12,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹8,000', also: 'certificate' },
    ],
    close: 'Where passion meets power, guitars roar, drums thunder, and bands battle for the spotlight.',
  },
  mridang: {
    fee: '₹299',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Mridang is the inter-college solo instrumental competition where strings, keys, winds and percussion take centre stage. Solo instrumentalists from colleges across the region present a live performance of their choice, across classical, folk, fusion and contemporary western styles, showcasing their technique, tone, rhythm and musical expression.',
      'With an attentive audience, a professional sound setup and a stage that lets every note breathe, Mridang celebrates the art of the instrumentalist and gives young musicians a platform to let their instrument do the talking.',
    ],
    rounds: [
      {
        title: 'Solo Instrumental Performance Round',
        text: '3 minutes per participant: 1 minute for setup and sound check and up to 2 minutes of performance',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration Fee is ₹299 (strictly non-refundable and non-transferable).',
          'Team Limit is 1, no accompanist or co-performer on stage.',
          'Open theme (Indian classical, folk, fusion, western or contemporary; any genre on a single instrument).',
          'Time Limit will be 2 minutes (maximum) of performance. Going over time will incur a penalty..',
          'The performance must be purely instrumental on a single instrument. Vocals or lyrics of any kind are not allowed (rhythmic syllables / bols for percussion are permitted).',
          'Backing tracks are allowed (they should not contain the instrument you are playing), and pre-recorded music is not allowed. Metronome / click track and live loop pedals are permitted.',
          'Participants must bring their own instruments, cables, pedals, stands and accessories.',
          'Participants must follow the time limits. Participants shall be penalised for not doing so.',
          'Use of any kind of fluid, flame, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material which has the possibility of tampering with or damaging the stage is strictly not allowed.',
          'All slot allocations will be done through a lottery system.',
          'Obscenity of any kind is not allowed and will lead to immediate disqualification.',
          'The permitted audio (click track, metronome or live loop), if any, should be brought in a pen drive in .mp3 format only and submitted to the organising team 7 days before the competition (the exact date will be specified by the organising team). No change in the audio will be entertained after that.',
          'Participants must be current college students.',
          'The organising team reserves the right to change and modify the rules.',
          'The decision of the judges will be final and binding.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'The participants are responsible for their own instruments, costumes and accessories. No last-minute requests for requirements will be provided by the organising committee.',
          'Being an inter-collegiate festival, external help in any form, whether composition, arrangement, accompaniment or coaching, is strictly forbidden. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach at least 2 hours before the competition. Entry after that will not be allowed, and the participation of anyone arriving late will be cancelled.',
          'Participants are required to use their own instruments for the event. Any request will not be entertained.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. If found guilty, the participant will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Participants must submit their name, college, instrument and the title / raga / genre of their piece (original or cover) at least 7 days before the fest (the exact date will be specified by the organising team).',
          'Audio files (if any) must be submitted in .mp3 / .mp4 format only, by the date specified by the organising team (at least 7 days before the fest).',
          'Participants must bring a valid college ID card on the day of the event.',
        ],
      },
    ],
    judging: [
      {
        name: 'Technical Proficiency and Command',
        marks: 10,
        text: 'Accuracy, technique and control of the instrument.',
      },
      { name: 'Tone and Sound Quality', marks: 10, text: 'Clarity, richness of tone and dynamics.' },
      { name: 'Rhythm, Tempo and Timing', marks: 10, text: 'Laya/taal, steadiness and tempo control.' },
      { name: 'Melody and Expression', marks: 10, text: 'Phrasing, emotion (bhava) and musical interpretation.' },
      { name: 'Improvisation and Creativity', marks: 10, text: 'Spontaneity, variations and musical imagination.' },
      { name: 'Originality and Arrangement', marks: 10, text: 'Composition, arrangement and uniqueness of the piece.' },
      {
        name: 'Stage Presence and Audience Connect',
        marks: 10,
        text: 'Confidence, body language and overall impact on the crowd.',
      },
      {
        name: 'Selection of Piece and Adherence to Time',
        marks: 10,
        text: 'Suitability and difficulty of the piece, and time management.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹7,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close: 'Where words fade and instruments speak, let your music take centre stage.',
  },
  'raaga-refusion': {
    fee: '₹499',
    team: 'Two people',
    mode: 'Offline',
    about: [
      'Raaga Refusion is an inter-college duo instrumental competition where music meets creativity. Teams of two take the stage to showcase their instrumental skills, coordination and musical chemistry through a live performance.',
      'Whether it is experimenting with different genres, creating unique arrangements or bringing their own musical style to the stage, duos are encouraged to push boundaries and deliver a performance that stands out.',
      'With an attentive audience and a professional sound setup, Raaga Refusion celebrates the conversation between two instruments and gives young musicians a platform to shine!',
    ],
    rounds: [
      {
        title: 'Duo Instrumental Performance Round',
        text: '7 minutes per duo: 2 minutes for setup and sound check and 4 to 5 minutes of performance',
        points: [
          'Each duo gets 7 minutes on stage: 2 minutes for setup and sound check, and 4 to 5 minutes of performance (5 minutes maximum).',
          'The performance order will be decided by lottery.',
          'Judges will score each duo on the judging criteria below, and the highest total score wins. Ties will be broken by the Synchronisation and Coordination score.',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration Fee is ₹499 (strictly non-refundable and non-transferable).',
          'Team Limit is exactly 2 members per team (duo). No additional performer or accompanist is allowed on stage.',
          'Each duo must perform for 4 to 5 minutes (maximum 5 minutes). Going over the time limit will incur a penalty.',
          'Each duo must have exactly 2 performers, each playing one instrument.',
          'The performance must be purely instrumental. Vocals or lyrics of any kind are not allowed.',
          'Backing tracks and pre-recorded music are not allowed. Only a metronome or click track and live loop pedals are permitted.',
          'Participants must bring their own instruments, cables, pedals, stands and accessories. Only a speaker or amplifier will be provided.',
          'External help in any form, whether composition, arrangement, accompaniment or coaching, is strictly prohibited and will result in disqualification.',
          'Any form of obscenity will lead to immediate disqualification.',
          'Use of fluids, flames, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'All slot allocations will be done through a lottery system.',
          'Participants must be current college students.',
          'Teams must follow the time limits and strictly stick to their theme. Teams failing to do so will be penalised.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Being an inter-collegiate festival, external help in any form, whether composition, arrangement, accompaniment or coaching, is strictly forbidden. If brought to the notice of the coordinators, the duo stands disqualified.',
          'Participants are responsible for their own instruments, costumes and accessories. No last-minute requests for requirements will be provided by the organising committee.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants must arrive at least 2 hours before the competition. Late entry will not be allowed, and the participation of any duo arriving late will be cancelled.',
          'Participants must use their own instruments. Any other requests will not be entertained.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking, e-cigarettes and vaping are strictly prohibited on campus. Violation will lead to immediate disqualification of the duo.',
        ],
      },
      {
        title: 'What to bring and send',
        items: ['Participants must bring a valid college ID card on the day of the event.'],
      },
    ],
    judging: [
      { name: 'Technical Proficiency', marks: 10, text: 'Command, accuracy and control of both instruments.' },
      {
        name: 'Synchronisation and Coordination',
        marks: 10,
        text: 'Tightness, timing and balance between the two performers.',
      },
      { name: 'Tone and Sound Quality', marks: 10, text: 'Clarity, richness of tone and dynamics.' },
      {
        name: 'Improvisation and Interplay',
        marks: 10,
        text: 'Spontaneity and the musical conversation between the two instruments.',
      },
      { name: 'Originality and Arrangement', marks: 10, text: 'Composition, arrangement and uniqueness of the piece.' },
      {
        name: 'Stage Presence and Audience Connect',
        marks: 10,
        text: 'Confidence, body language and overall impact on the crowd.',
      },
      { name: 'Adherence to Time and Rules', marks: 10, text: 'Time management and conduct.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹5,000', also: 'certificates' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificates' },
      { place: '2nd Runner Up', prize: '', also: 'Certificates' },
    ],
    close: 'Two instruments, one stage, endless possibilities. Strike the right chord. Make it Raaga Refusion!',
  },
  aaroh: {
    fee: '₹299',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Aaroh is the inter-college solo Indian and classical singing competition that celebrates the depth and discipline of Indian classical music. Solo vocalists from colleges across the region present a raga-based rendition from the Hindustani or Carnatic tradition, showcasing their command over swar, taal, laya and bhava.With an attentive audience, a professional sound setup and a stage that honours every note, Aaroh keeps the classical tradition alive and gives young vocalists a platform to take their riyaz to the stage.',
    ],
    rounds: [
      {
        title: 'Without Backing Track',
        text: '2 to 3 minutes of performance; 4 minutes per participant including 1 minute for setup / changeover',
        points: [
          'Each participant performs for 2 to 3 minutes without any backing track.',
          'Slot order will be decided by lottery.',
          'Judges will score each participant on the judging criteria below. The top 10 participants move to Round 2.',
        ],
      },
      {
        title: 'With Backing Track',
        text: '3 to 4 minutes of performance; 6 minutes per participant including 2 minutes for setup / loading the track',
        points: [
          'Each finalist performs for 3 to 4 minutes with a backing track, submitted as per the guidelines.',
          'Slot order will be decided by lottery.',
          'Judges will score each finalist on the judging criteria below; the highest Round 2 total score wins.',
          'Exceeding the time limit in either round will result in immediate disqualification.',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Team Limit is 1 (solo). No accompanists or co-performers allowed.',
          'Round 1: 2 to 3 minutes (without backing track); Round 2: 3 to 4 minutes (with backing track). Exceeding the time limit will result in immediate disqualification.',
          '₹299 registration fee.(strictly non-refundable and non-transferable).',
          'Accompanists are NOT allowed. The performance must be a solo vocal performance with no accompanist or co-performer on stage.',
          'Round 1 must be performed without any backing track. In Round 2, an instrumental backing track (no vocals) is allowed. Backing vocals are not allowed in any round. A tanpura is permitted in both rounds.',
          'The Round 2 backing track (instrumental only, no vocals), if any, should be brought in a pen drive in .mp3 format only and submitted to the organising team 7 days before the competition (the exact date will be specified by the organising team). No change in the audio will be entertained after that.',
          'Participants must follow the time limits and strictly stick to their theme. Exceeding the time limit will result in immediate disqualification.',
          'Use of any kind of fluid, flame, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material which has the possibility of tampering with or damaging the stage is strictly not allowed.',
          'All slot allocations will be done through a lottery system.',
          'Obscenity of any kind is not allowed and will lead to immediate disqualification.',
          'Participants must be current college students.',
          'The organising team reserves the right to change and modify the rules.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'The participants are responsible for their own tanpura, costumes and accessories. No last-minute requests for requirements will be provided by the organising committee.',
          'Being an inter-collegiate festival, external help in any form, whether composition, vocal coaching or styling, is strictly forbidden.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach at least 2 hours before the competition. Entry after that will not be allowed, and the participation of anyone arriving late will be cancelled.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. If found guilty, the participant will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Audio files must be submitted in .mp3 / .mp4 format only, by the date specified by the organising team (at least 7 days before the fest).',
          'Participants must bring a valid college ID card on the day of the event.',
        ],
      },
    ],
    judging: [
      { name: 'Swar and Pitch Accuracy', marks: 10, text: 'Correctness of notes and staying in shruti.' },
      {
        name: 'Raga Purity and Authenticity',
        marks: 10,
        text: 'Adherence to the grammar, character and mood of the raga.',
      },
      { name: 'Taal and Laya', marks: 10, text: 'Command over rhythm, tempo and the cycle of the taal.' },
      { name: 'Tone and Voice Quality', marks: 10, text: 'Clarity, richness and control of the voice.' },
      { name: 'Improvisation', marks: 10, text: 'Quality of alap, taan, sargam and other embellishments.' },
      {
        name: 'Composition and Presentation',
        marks: 10,
        text: 'Rendition of the bandish / kriti and structure of the performance.',
      },
      {
        name: 'Expression and Stage Presence',
        marks: 10,
        text: 'Bhava, confidence and overall impact on the audience.',
      },
      { name: 'Adherence to Time and Rules', marks: 10, text: 'Time management and conduct.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹7,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close: 'Where every note tells a story and every voice celebrates the timeless beauty of Indian classical music.',
  },
  reverb: {
    fee: '₹299',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Reverb is the inter-college solo western singing competition where voices take the spotlight.',
      'Solo vocalists from colleges across the region step on stage to perform their choice of western songs across pop, rock, jazz, blues, R&B, soul, country and musical theatre, showcasing their range, control and stage command.',
      'With a live crowd, a professional sound setup and a stage built for vocalists, Reverb celebrates the power of the human voice and gives emerging singers a platform to make every note echo.',
    ],
    rounds: [
      {
        title: 'Without Backing Track',
        text: '2 to 3 minutes per participant',
        points: [
          'Each participant performs for 2 to 3 minutes without any backing track. Self-accompaniment on one instrument is allowed.',
          'The performance order will be decided by lottery.',
          'Judges will score each participant on the judging criteria below. The top 10 participants will move to Round 2.',
        ],
      },
      {
        title: 'With Backing Track',
        text: '3 to 4 minutes per participant',
        points: [
          'Each finalist performs for 3 to 4 minutes with a backing track, submitted as per the rules above.',
          'The performance order will be decided by lottery.',
          'Judges will score each finalist on the judging criteria below, and the highest Round 2 total score wins.',
          'Exceeding the time limit in either round will result in immediate disqualification.',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration Fee is ₹299 (strictly non-refundable and non-transferable).',
          'Team Limit is 1 participant. Backup vocalists, co-performers and accompanists are not allowed.',
          'Western songs only, across genres such as pop, rock, jazz, blues, R&B, soul, country and musical theatre.',
          'Time Limit for Round 1: 2 to 3 minutes (without backing track); Round 2: 3 to 4 minutes (with backing track). Exceeding the time limit will result in immediate disqualification.',
          'The song must be in English (or another western language) and from a western genre.',
          'Round 1 must be performed without any backing track. In Round 2, a karaoke or instrumental backing track is allowed, but it must not contain lead or guide vocals.',
          'Participants may accompany themselves on one instrument (guitar or keyboard). No separate accompanist is allowed.',
          'Lip-syncing, pre-recorded vocals and live pitch correction or auto-tune effects are not allowed and will lead to disqualification.',
          'Participants must arrange their own instruments, costumes and karaoke tracks.',
          'External help in any form, whether arrangement, accompaniment, vocal coaching or styling, is strictly prohibited.',
          'Any form of obscenity will lead to immediate disqualification.',
          'Use of fluids, flames, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'The Round 2 karaoke / backing track should be brought in a pen drive in .mp3 format only and submitted to our team 7 days prior to the competition (the exact date will be specified by the organizing team). No change in the audio will be entertained post that.',
          'All slot allocations will be done through a lottery system.',
          'Participants must be current college students.',
          'Participants must follow the time limits and stick to the theme. Exceeding the time limit will result in immediate disqualification.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Being an inter-collegiate festival, external help in any form, whether arrangement, accompaniment, vocal coaching or styling, is strictly forbidden.',
          'Participants are responsible for their own instruments, costumes and karaoke tracks. No last-minute requests for requirements will be provided by the organising committee.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants must arrive at least 2 hours before the competition. Late entry will not be allowed, and participation will be cancelled.',
          'Participants must use their own instruments. Any other requests will not be entertained.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking, e-cigarettes and vaping are strictly prohibited on campus. Violation will lead to immediate disqualification.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Participants must submit their Round 2 backtrack at least 7 days prior to the fest (the exact date will be specified by the organizing team).',
          'Audio files (if any) must be submitted in .mp3 / .mp4 format only, by the date specified by the organizing team (at least 7 days prior to the fest).',
          'Participants must bring a valid college ID card on the day of the event.',
        ],
      },
    ],
    judging: [
      { name: 'Pitch and Tuning', marks: 10, text: 'Accuracy of notes and staying in key.' },
      { name: 'Tone and Voice Quality', marks: 10, text: 'Clarity, warmth and texture of the voice.' },
      {
        name: 'Range, Control and Technique',
        marks: 10,
        text: 'Breath control, vocal range, dynamics and transitions.',
      },
      { name: 'Rhythm and Timing', marks: 10, text: 'Staying on the beat and phrasing with the track.' },
      { name: 'Emotion and Expression', marks: 10, text: 'Interpretation and emotional connect with the song.' },
      {
        name: 'Song Selection and Arrangement',
        marks: 10,
        text: 'Suitability of the song and creativity in its delivery.',
      },
      {
        name: 'Stage Presence and Crowd Engagement',
        marks: 10,
        text: 'Confidence, body language and overall impact on the crowd.',
      },
      { name: 'Adherence to Time and Rules', marks: 10, text: 'Time management and conduct.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹7,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close: '',
  },
  'bars-mayhem': {
    fee: '₹299',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Bars Mayhem is the inter-college solo rap competition where lyricism, flow and stage command decide who owns the mic.',
      'Solo rappers from colleges across the region step up to showcase their written verses, and the selected rappers then take on a high-pressure freestyle round on the same beat.',
      'With heavy beats, a roaring crowd and a no-holds-barred (but respectful) spirit, Bars Mayhem celebrates hip-hop culture and gives emerging rappers a platform to prove their bars.',
    ],
    rounds: [
      {
        title: 'Solo Showcase Round',
        text: 'Each rapper performs a prepared verse of 3 to 4 minutes; 5 minutes per participant including 1 minute of setup',
        points: [
          'Each rapper performs a prepared original verse of 3 to 4 minutes.',
          'Rappers can use their own beat (as per the guidelines) or choose from the organisers’ beats.',
          'The top 12 scorers move to the Rap Battle round.',
        ],
      },
      {
        title: 'Rap Battle Round',
        text: '1 v 1 of shortlisted contestants (3 to 4 minutes per participant)',
        points: [
          '1 v 1 rap battle of the shortlisted contestants.',
          'Slotting for this round will be done through a lottery system.',
          'The top 6 scorers move to the Freestyle round.',
        ],
      },
      {
        title: 'Freestyle Round',
        text: 'Selected rappers freestyle on the given beat provided by the organising team and the judges; up to 2 minutes of freestyle per rapper',
        points: [
          'The selected rappers will freestyle on the given beat, provided to them by the organisers.',
          'Each rapper gets up to 2 minutes of freestyle on the beat; the order will be decided by lottery.',
          'Judges will score each rapper on the criteria below; the highest total score wins.',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          '₹299 per participant.(strictly non-refundable and non-transferable).',
          'Team Limit is 1, no hype man or backup on stage. Accompanists are strictly not allowed.',
          'Open theme in the Showcase round; freestyle on the beat provided by the organisers in Round 3 (respectful).',
          'Time Limit is Round 1: 3 to 4 minutes; Round 2: 3 to 4 minutes; Round 3: freestyle on the beat provided (up to 2 minutes per rapper). Going over time will incur a penalty.',
          'Lyrics must be original. Any plagiarised verse will lead to immediate disqualification.',
          'A printed or handwritten lyrics sheet must be given to the organising team and the judges before the start of Round 1. Failing to do so will lead to immediate disqualification.',
          'No abusive, derogatory, communal, casteist, racist, sexist, religious or political lyrics are allowed.',
          'Beats for the Showcase round may be brought in a pen drive in .mp3 format only and submitted 7 days before the competition. No change will be entertained after that. The Round 3 freestyle will be on the given beat, provided to the rappers by the organisers.',
          'Vulgarity, obscenity or any inappropriate behaviour will lead to immediate disqualification.',
          'Stage Safety: No fluid, flame, powders, glitters, sharp objects or any material that may damage or tamper with the stage is allowed.',
          'All slotting and the order of all rounds will be decided through a lottery system.',
          'Participants must be current college students.',
          'Participants must follow the time limits strictly. Exceeding the limit will lead to a penalty.',
          'The organising team reserves the right to change and modify the rules.',
          'The decision of the judges will be final and binding.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'The participants are responsible for their own lyrics, costumes and background music. No last-minute requests for requirements will be provided by the organising committee.',
          'Being an inter-collegiate festival, external help in any form, whether lyric writing, production or coaching, is strictly forbidden. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach at least 2 hours before the competition. Entry after that will not be allowed, and the participation of anyone arriving late will be cancelled.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. If found guilty, the participant will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Participants must submit their name, college and rap name (if any), along with the lyrics of their Showcase verse, at least 7 days before the fest.',
          'Participants must bring a valid college ID card on the day of the event.',
        ],
      },
    ],
    judging: [
      { name: 'Lyricism and Wordplay', marks: 10, text: 'Quality of writing, punchlines and metaphors.' },
      { name: 'Flow and Delivery', marks: 10, text: 'Rhythm, cadence and diction.' },
      { name: 'Beat Selection and Rhythm Control', marks: 10, text: 'Staying on the beat.' },
      { name: 'Originality and Creativity', marks: 10, text: 'Unique style and content.' },
      { name: 'Stage Presence', marks: 10, text: 'Confidence, energy and body language.' },
      { name: 'Crowd Engagement', marks: 10, text: 'Overall impact on the crowd.' },
      { name: 'Improvisation – Freestyle Round', marks: 10, text: 'Quality of freestyle on the given beat.' },
      { name: 'Adherence to Rules and Time', marks: 10, text: 'Time management and conduct.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹5,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close: 'Where bars speak louder than words and every beat is a chance to own the mic.',
  },
  chandrakala: {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Chandrakala is an energetic and competitive dance event designed exclusively for dancers with a classical/folk or traditional dance background. This event tests versatility, spontaneity, rhythmic intelligence, stage presence, and the ability to adapt classical/folk dance vocabulary in a competitive environment.',
      'From the structured grace of classical mudras and abhinaya to the earthy zest and vibrant leaps of folk traditions, Chandrakala brings two rich worlds onto one stage. Watch classical precision and folk exuberance share the spotlight as soloists move between refined storytelling and spirited, high-energy expression.',
      'Bring your finest expressions, sharpest footwork, and fearless energy – the stage is yours to claim.',
    ],
    rounds: [
      {
        title: 'Final Round',
        text: 'Each participant will present one solo performance based on an Indian classical or folk dance form of their choice.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹349/- (strictly non-refundable and non-transferable).',
          'Solo participation; one participant per entry.',
          'Participants must be current college students or school students of Classes 11 and 12. Each participant must register individually.',
          'Participants can perform only Indian classical or folk dance forms. Western dance forms are not permitted.',
          'The performance must be between 3–5 minutes. Exceeding the time limit will attract penalties.',
          'Final audio tracks must be submitted in MP3 format through the official communication channel at least 7 days before the competition. Participants must also carry their final audio on a pen drive.',
          'The use of props is allowed. Participants must arrange all props themselves.',
          'Costumes must be appropriate and authentic to the classical or folk dance form being performed.',
          'No accompanists are allowed.',
          'Vulgarity, obscenity or any inappropriate behaviour will result in immediate disqualification.',
          'Use of fluids, flames, powders, glitter, sharp objects or any materials that may damage the stage is strictly prohibited.',
          'The decision of the judges will be final and binding.',
          'Violation of any rules or failure to adhere to the time limit may result in penalties or disqualification.',
          'The organising team reserves the right to change or modify the rules. Any changes must be communicated to participants before the competition day.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Participants must complete individual registration through the official registration process.',
          'Final audio tracks must be submitted in MP3 format through the official communication channel at least 7 days before the competition.',
          'Participants must carry a pen drive containing their final audio track.',
          'Any backdrop video, if used, must be submitted 7 days before the competition. No changes will be entertained after the submission deadline.',
          'Participants are responsible for arranging their own costumes and props.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants must arrange their own props for the event. Any last-minute requests for props will not be entertained.',
          'All participants must report at least 2 hours before the competition. Late entry will not be allowed, and participation may be cancelled.',
          'Green rooms will be provided subject to availability.',
          'Smoking, carrying e-cigarettes or vaping is strictly prohibited on campus. Any participant found violating this rule will be disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Final audio tracks must be submitted in MP3 format at least 7 days before the competition.',
          'Participants must carry a pen drive containing the final audio track.',
          'The backdrop video, if any, must be submitted 7 days before the competition.',
          'All costumes and props must be arranged by the participants.',
        ],
      },
    ],
    judging: [
      { name: 'Nritya', marks: 10, text: 'Technical skill, precision and quality of dance movements.' },
      { name: 'Abhinaya', marks: 10, text: 'Facial expressions, gestures and storytelling through dance.' },
      { name: 'Choreography', marks: 10, text: 'Arrangement, coordination and flow of dance sequences.' },
      { name: 'Overall Impact', marks: 10, text: 'Overall effectiveness and impression of the performance.' },
      { name: 'Stage Presence', marks: 10, text: 'Confidence, energy and ability to engage the audience.' },
      { name: 'Rhythm and Timing', marks: 10, text: 'Synchronisation with music, beats and tempo.' },
      {
        name: 'Costume and Props',
        marks: 10,
        text: 'Suitability, presentation and effective use of costumes and props.',
      },
      { name: 'Creativity and Originality', marks: 10, text: 'Uniqueness, innovation and creative presentation.' },
      {
        name: 'Expression and Emotional Connection',
        marks: 10,
        text: 'Ability to convey emotions and connect with the audience.',
      },
      { name: 'Diversity of Movement', marks: 10, text: 'Variety, range and complexity of dance movements.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹8,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹5,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹3,000', also: 'certificate' },
    ],
    close:
      'Let tradition take the stage, let rhythm tell your story and let every move celebrate the timeless beauty of Indian classical and folk dance.',
  },
  nrityakala: {
    fee: '₹1,999',
    team: '6 to 12 members',
    mode: 'Offline',
    about: [
      'Nrityakala is the Classical and Folk Group Dance Competition of Uphoria 2027, envisioned as a celebration of India’s diverse cultural heritage and rich artistic traditions. It provides a vibrant platform for student performers to showcase the beauty, diversity and essence of India’s classical and folk dance forms.',
      'Bringing together talented dance groups from across institutions, Nrityakala invites participants to present performances inspired by the traditions, stories and cultural identities of different regions. Through expressive movements, intricate choreography, rhythmic precision and compelling storytelling, each performance offers a glimpse into India’s cultural landscape.',
      'Participants are encouraged to reflect the authenticity of their chosen dance form through appropriate costumes, music and traditional elements. Props are optional, but teams are responsible for arranging any props they choose to use. Nrityakala is a tribute to India’s living traditions, bringing culture, creativity and artistic expression together on one stage.',
    ],
    rounds: [
      {
        title: 'Final Round',
        text: 'The competition will consist of one round, with no preliminary round. All registered teams may perform classical or folk dance forms of their choice.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹1,999 per team (strictly non-refundable and non-transferable).',
          'This is a group performance competition. Solo entries are not permitted.',
          'Only classical and folk dance forms are permitted. Teams may choose any classical or folk dance form, provided the performance maintains cultural relevance and authenticity.',
          'Each team must consist of a minimum of 6 and a maximum of 12 participants.',
          'Each team will have a minimum of 5 minutes and a maximum of 10 minutes for its performance.',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'All performance slots will be allotted through a lottery system.',
          'Performances must adhere to the selected dance forms and their cultural significance. Costumes must be appropriate and reflect the authenticity of the chosen dance forms.',
          'Final audio tracks must be submitted in MP3 format at least 7 days before the competition. Teams must also carry a backup copy on a pen drive.',
          'The use of props is optional. Participating teams are solely responsible for arranging any props they choose to use.',
          'Any special requirements regarding stage lighting or technical arrangements must be communicated to the organising committee in advance.',
          'The backdrop video, if used, must be submitted 7 days before the competition. No changes will be entertained after submission.',
          'Fluids, flames, powders, glitter, coloured smoke bombs, heavy or sharp objects, or any material that may tamper with or damage the stage are strictly prohibited.',
          'Vulgarity, obscenity or inappropriate behaviour will lead to immediate disqualification.',
          'Smoking, carrying e-cigarettes or vaping is prohibited on campus. Teams found violating this rule will be immediately disqualified.',
          'The decision of the judges will be final and binding. The organising team reserves the right to modify the rules.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Teams must complete their registration through the process announced by the organising committee and submit participant details before the prescribed deadline.',
          'Final audio tracks must be submitted in MP3 format at least 7 days before the competition. Participants must carry a backup copy on a pen drive.',
          'Any special requirements regarding lighting, sound or technical arrangements must be communicated in advance through the prescribed format.',
          'Teams are responsible for arranging their own costumes, makeup and props. No last-minute requests for additional requirements will be entertained.',
          'External assistance in choreography, costume design or makeup, if prohibited under the inter-collegiate festival guidelines, will result in disqualification.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participating teams must report at least 2 hours before the competition. Late arrivals may result in cancellation of participation.',
          'Participants must arrange and manage their own props and accessories.',
          'Green rooms will be provided subject to availability.',
          'Teams must maintain discipline and cooperate with the organising committee. Participants must ensure that their props and costumes do not create safety hazards.',
          'Smoking, e-cigarettes and vaping are strictly prohibited on campus. Any violation may result in disqualification.',
        ],
      },
    ],
    judging: [
      {
        name: 'Choreography and Dance Technique',
        marks: 10,
        text: 'Quality of choreography, technical skills, execution and overall dance presentation.',
      },
      {
        name: 'Synchronization and Coordination',
        marks: 10,
        text: 'Coordination among team members and synchronization with music and rhythm.',
      },
      {
        name: 'Cultural Authenticity',
        marks: 10,
        text: 'Accuracy and authenticity in representing the selected classical or folk dance form.',
      },
      {
        name: 'Expressions and Storytelling',
        marks: 10,
        text: 'Facial expressions, emotional connection and ability to communicate the cultural story through dance.',
      },
      { name: 'Costumes and Styling', marks: 10, text: 'Relevance, authenticity and presentation of costumes.' },
      {
        name: 'Props and Creativity',
        marks: 10,
        text: 'Appropriate use of props and creativity in incorporating them into the performance.',
      },
      {
        name: 'Stage Utilization',
        marks: 10,
        text: 'Effective use of stage space, formations and movement transitions.',
      },
      {
        name: 'Musicality and Rhythm',
        marks: 10,
        text: 'Ability to maintain rhythm, timing and coordination with the selected music.',
      },
      {
        name: 'Overall Impact',
        marks: 10,
        text: 'Audience engagement, originality and overall impression of the performance.',
      },
      {
        name: 'Stage Presence and Energy',
        marks: 10,
        text: 'Confidence, expressions, enthusiasm and ability to engage the audience.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹20,000', also: 'certificates' },
      { place: '1st Runner Up', prize: '₹12,000', also: 'certificates' },
    ],
    close:
      'Celebrate India’s living traditions through movement, rhythm and storytelling. Bring your culture to the stage with Nrityakala!',
  },
  'kala-sangam': {
    fee: '₹499',
    team: 'Two people',
    mode: 'Offline',
    about: [
      'Kala Sangam is a graceful duet dance competition that celebrates the rich heritage of classical and folk dance forms.',
      'The challenge is to fuse the grace, technique and storytelling of distinct art forms into a seamless performance, showcasing creativity and teamwork. Participants may present a single dance form, a fusion within one category, or a combination of classical and folk forms.',
      'Kala Sangam celebrates diversity, innovation and timeless dance traditions through a captivating fusion of creativity and culture.',
    ],
    rounds: [
      {
        title: 'Duet Dance Round',
        text: 'One final round, with no preliminary round. Each pair performs for 5 to 6 minutes.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹499 per team (strictly non-refundable and non-transferable).',
          'Each entry must have exactly 2 performers. Both participants must be current college students or school students of Classes 11 and 12, and must belong to the same school or college. Accompanists, if any, must be included within the team limit.',
          'The performance must be based on classical and/or folk dance forms. Participants may perform a single dance form or a fusion within a single category, such as Kathak or Bharatanatyam, or Haryanvi or Rajasthani folk dance, or present a fusion of classical and folk forms. All classical and folk dance forms are permitted.',
          'Each performance must be 5–6 minutes. Exceeding the prescribed time limit may lead to penalties.',
          'Pre-recorded music must be submitted in MP3 format through a pen drive 7 days before the competition. No changes to the audio will be entertained after submission. Participants must also carry the final audio file on a pen drive on the event day.',
          'If a backdrop video is used, it must be submitted 7 days before the competition. No changes will be accepted after submission.',
          'Props are allowed and must be arranged by the participants. Costumes must align with the theme and be appropriate for the selected classical or folk dance forms.',
          'External assistance in any form, including choreography, costume design or makeup, is strictly prohibited. If reported or observed, the team may be disqualified.',
          'Obscenity, vulgarity or any inappropriate behaviour is not allowed and will lead to immediate disqualification.',
          'Fluids, flames, powders, glitter, coloured smoke bombs, heavy or sharp objects, or any material that may tamper with or damage the stage are strictly prohibited.',
          'All performance slots will be allotted through a lottery system.',
          'All participants must report at least 2 hours before the competition. Late entries will not be allowed and the team’s participation may be cancelled.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking, carrying e-cigarettes or vaping is prohibited on campus. Teams found violating this rule will be immediately disqualified.',
          'The decision of the judges will be final and binding. The organising team reserves the right to change or modify the rules. Any rule violation or failure to follow the prescribed guidelines may result in penalties or disqualification.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Teams are responsible for arranging their own dresses, makeup and background music. No last-minute requests for additional requirements will be entertained.',
          'Final audio tracks must be submitted in MP3 format through a pen drive 7 days before the competition. No changes will be accepted after submission.',
          'If a backdrop video is used, it must be submitted 7 days before the competition. No changes will be accepted after submission.',
          'External help in any form, including choreography, costume design or makeup, is strictly forbidden. If brought to the notice of the coordinators, the team may be disqualified.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants are required to arrange and use their own props. Requests for props or other arrangements will not be entertained.',
          'All participants must report at least 2 hours before the competition. Entry after the reporting deadline will not be allowed and the participation of a late-arriving team may be cancelled.',
          'Green rooms will be provided to teams subject to availability and on a first-come, first-served basis.',
          'Smoking, carrying e-cigarettes or vaping is not allowed on campus. Teams found violating this rule will be immediately disqualified.',
        ],
      },
    ],
    judging: [
      { name: 'Nritya', marks: 20, text: 'Technique and execution of both dance styles.' },
      {
        name: 'Abhinaya',
        marks: 15,
        text: 'Facial expressions, body language, hand and eye movements, and emotional portrayal.',
      },
      {
        name: 'Choreography',
        marks: 20,
        text: 'Creativity, technical complexity, and smooth fusion of both dance styles.',
      },
      { name: 'Stage Presence', marks: 10, text: 'Confidence, energy, and charisma.' },
      { name: 'Synchronization', marks: 15, text: 'Coordination and harmony between performers.' },
      {
        name: 'Costumes and Props',
        marks: 10,
        text: 'Relevance, creativity, and effective use of costumes and props.',
      },
      { name: 'Overall Impact', marks: 10, text: 'Emotional, visual, and aesthetic impact on the audience.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹12,000', also: 'certificates' },
      { place: '1st Runner Up', prize: '₹8,000', also: 'certificates' },
    ],
    close:
      'Celebrate the grace of tradition and the rhythm of unity — let two art forms come together in one unforgettable performance!',
  },
  'groove-wars': {
    fee: '₹2,499',
    team: '8 to 25 members',
    mode: 'Offline',
    about: [
      'Groove Wars is a group dance competition where teams bring together passion, creativity and collective energy to set the stage alive. Teams from different colleges showcase their talent through intricate routines that blend modern Western dance styles such as hip-hop, jazz and urban street with innovative storytelling.',
      'The stage becomes a vibrant arena of electrifying beats, dazzling lights and synchronized movement. Each team presents its own distinctive style through expressive choreography, daring stunts and seamless transitions. Groove Wars celebrates rhythm, teamwork and creativity, giving performers a platform to turn their ideas into an unforgettable group performance.',
    ],
    rounds: [
      {
        title: 'Group Dance',
        text: 'Each team must present one group dance performance of 6 to 10 minutes. A minimum of 6 and a maximum of 18 members may be on stage at any time. If the time limit is exceeded by more than 5 minutes, the team will be asked to leave the stage with an extra penalty of 4%.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Each team must consist of a minimum of 8 and a maximum of 25 participants. A minimum of 6 and a maximum of 18 members may be on stage at any time.',
          'The theme will be chosen by each team.',
          'Each team must perform for a minimum of 6 minutes and a maximum of 10 minutes.',
          'Teams must follow the time limit and strictly adhere to their chosen theme. Teams may be penalized for non-compliance.',
          'Slot allocation will be conducted through a lottery system.',
          'Obscenity of any kind is prohibited and will lead to immediate disqualification.',
          'Fluids, flames, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may tamper with or damage the stage are strictly prohibited.',
          'Pre-recorded music must be submitted in .mp3 format on a pen drive to the organising team 7 days before the competition. No changes to the audio will be permitted after submission.',
          'The backdrop video for the performance must also be submitted 7 days before the competition. No changes to the backdrop video will be permitted after submission.',
          'Teams must arrange their own props and costumes.',
          'Participants must be current college students or school students of Classes 11 and 12. Each team must consist of performers from one school or college only.',
          'The registration fee is strictly non-refundable and non-transferable.',
          'The organising team reserves the right to change or modify the rules and regulations whenever necessary.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'External help in any form, including choreography, design or make-up, is strictly prohibited. If brought to the notice of the coordinators, the team may be disqualified.',
          'Teams are responsible for arranging their own dresses, make-up and background music. The organising committee will not entertain last-minute requests for requirements.',
          'Any specific requirements regarding lights or smoke must be communicated in advance by email in a documented format. Teams should carry a printed copy of the request to avoid last-minute difficulties.',
          'Teams must submit a list containing the names of all dancers before the fest.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Teams must use their own props. Requests for props or other requirements will not be entertained.',
          'All teams must report at least 2 hours before the competition. Entry will not be allowed after that, and late participation will be cancelled.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. Any team found violating this rule will be immediately disqualified.',
        ],
      },
    ],
    judging: [
      { name: 'Creativity', marks: 20, text: 'Originality and fresh ideas in the performance.' },
      { name: 'Choreography', marks: 20, text: 'Composition, formations, transitions and execution.' },
      { name: 'Stage Presence', marks: 20, text: 'Confidence, energy, expression and audience connect.' },
      { name: 'Ideation', marks: 20, text: 'Strength of the concept and how clearly it is presented.' },
      { name: 'Costume', marks: 20, text: 'Suitability and overall look.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹20,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹12,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹8,000', also: 'certificate' },
    ],
    close:
      'Feel the rhythm, bring your team together and let every move set the stage alive. Your passion. Your performance. Your Groove Wars!',
  },
  'beat-blitz': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Beat Blitz is a thrilling solo Western dance competition where performers take the stage to showcase their talent, creativity and individual style. Each dancer brings a signature flair through a mix of contemporary, hip-hop, jazz and other Western dance forms, using expressive choreography and dynamic movements to command the spotlight.',
      'From smooth transitions to powerful moves, every performance is an opportunity to tell a story, spark emotion and demonstrate versatility. Beat Blitz celebrates passion, artistry and individuality, turning the stage into an energetic space where dancers push their creative boundaries and make every step count.',
    ],
    rounds: [
      {
        title: 'Solo Dance',
        text: 'Each participant performs an individual routine of 1 minute 30 seconds to 3 minutes, showcasing their unique style and creativity.',
        points: ['All registered participants perform in this round.'],
      },
      {
        title: 'Theme Round',
        text: 'Participants perform to themes based on different emotions. Songs will be provided by the organisers, and participants will receive 10 minutes on the spot to choreograph their performance. Performance time will be 40 seconds to 1 minute.',
        points: ['The judges decide how many participants advance to this round. There is no fixed number.'],
      },
      {
        title: 'Battle Round',
        text: 'Finalists compete in a one-on-one dance battle. Each dancer gets 40 seconds to 1 minute per turn.',
        points: ['The judges decide the format of this round and how many participants advance to it.'],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹349 (strictly non-refundable and non-transferable.)',
          'Participation is individual, with a maximum of 5 participants permitted from each college.',
          'The competition will feature Western dance styles, including contemporary, hip-hop, jazz and other related forms.',
          'Participants must follow the prescribed time limits: Round 1 – 1 minute 30 seconds to 3 minutes; Rounds 2 and 3 – 40 seconds to 1 minute.',
          'In Round 2, themes will be based on different emotions, and songs will be provided by the organisers. Participants will have 10 minutes on the spot to choreograph.',
          'For Round 1, pre-recorded music must be submitted in .mp3 format on a pen drive to the organising team 7 days before the competition. No changes to the audio will be permitted after submission.',
          'Songs for the Theme Round will be provided by the organisers.',
          'The backdrop video for the performance must be submitted 7 days before the competition. No changes to the backdrop video will be permitted after submission.',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'Any kind of fluid, flame, powder, glitter, coloured smoke bomb, heavy or sharp object, or material that may tamper with or damage the stage is strictly prohibited.',
          'Fire or coloured materials are strictly prohibited. All props must be removed from the stage immediately after the performance.',
          'Participants are responsible for arranging their own costumes.',
          'Obscenity of any kind is prohibited and will lead to immediate disqualification.',
          'The organising team reserves the right to change or modify the rules and regulations whenever necessary.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'External help in any form, including choreography, design or make-up, is strictly prohibited. If brought to the notice of the coordinators, the participant may be disqualified.',
          'Participants are responsible for arranging their own dresses, make-up and background music. The organising committee will not entertain last-minute requests for requirements.',
          'Any specific requirements regarding lights or smoke must be communicated in advance by email in a documented format. Participants should carry a printed copy of the request to avoid last-minute difficulties.',
          'If the time limit is exceeded, the participant will be asked to leave the stage with an additional penalty of 4%.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants are required to use their own props. Any request for props or other requirements will not be entertained.',
          'All participants must report at least 2 hours before the competition. Entry will not be allowed after that, and late participation will be cancelled.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. Any participant found violating this rule will be immediately disqualified.',
        ],
      },
    ],
    judging: [
      { name: 'Creativity', marks: 20, text: 'Originality and fresh ideas in the performance.' },
      { name: 'Choreography', marks: 20, text: 'Composition, formations, transitions and execution.' },
      { name: 'Stage Presence', marks: 20, text: 'Confidence, energy, expression and audience connect.' },
      { name: 'Ideation', marks: 20, text: 'Strength of the concept and how clearly it is presented.' },
      { name: 'Costume', marks: 20, text: 'Suitability and overall look.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹8,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹5,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹3,000', also: 'certificate' },
    ],
    close:
      'Own the spotlight, feel the beat and let every move tell your story. Your rhythm. Your expression. Your Beat Blitz!',
  },
  'freestyle-frenzy': {
    fee: '₹599',
    team: '5 to 10 members (including the choreographer)',
    mode: 'Offline',
    about: [
      'Freestyle Frenzy is a high-energy street dance battle where raw talent, rhythm and creativity come together. Teams of dynamic dancers face off in electrifying showdowns, using their movement, musicality and stage presence to demonstrate their individual style and collective spirit.',
      'The competition celebrates the essence of freestyle dance through intense performances, powerful expressions and spontaneous energy. Every battle gives teams an opportunity to push their creative boundaries, respond to the music and captivate the audience through their skill, confidence and originality.',
      'With street dance at its core, Freestyle Frenzy transforms the stage into an arena of rhythm and friendly competition, where every move contributes to an unforgettable performance.',
    ],
    rounds: [
      {
        title: 'Eliminator Rounds',
        text: 'Teams will be paired randomly by drawing chits and will compete against one another in battles. Each battle will consist of three sub-rounds of 30 seconds each, performed to a song selected by the organising team. The number of eliminator rounds will depend on the number of participating teams.',
        points: [],
      },
      {
        title: 'Final Round',
        text: 'The top teams from the eliminator rounds will compete in the final. The judges decide the format of the final and how many teams reach it.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹599 (strictly non-refundable and non-transferable)',
          'Each team must consist of a minimum of 5 and a maximum of 10 members, including the choreographer.',
          'The theme for the competition is Street.',
          'Each team’s battle performance will consist of three sub-rounds of 30 seconds each. The overall time requirement is 30 to 90 seconds per team.',
          'Battle opponents will be selected randomly through a chit-drawing system.',
          'Battle songs will be selected by the organising team. Teams must not bring or use their own music.',
          'Participants must be current college students or school students of Classes 11 and 12, and each team must consist of performers from one school or college only.',
          'External help in choreography is strictly prohibited. Any violation brought to the notice of the coordinators may result in disqualification.',
          'Any kind of fluid, flame, powder, glitter, coloured smoke bomb, heavy or sharp object, or material that may tamper with or damage the stage is strictly prohibited.',
          'Obscenity of any kind is not allowed and will lead to immediate disqualification.',
          'Teams may use their own props, if any, and are responsible for arranging their own outfits and make-up.',
          'The organising team reserves the right to change or modify the rules and regulations whenever necessary.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'External help in choreography is strictly forbidden. If brought to the notice of the coordinators, the team may be disqualified.',
          'Teams must submit a list containing the names of all performers before the fest.',
          'All teams must strictly adhere to the time limits prescribed by the organisers.',
          'Teams are responsible for arranging their own outfits and make-up. The organising committee will not entertain last-minute requests for requirements.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All teams must report at least 2 hours before the competition. Entry will not be allowed after that, and late participation will be cancelled.',
          'Green rooms will be provided subject to availability, on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. Any team found violating this rule will be immediately disqualified.',
          'The judges decide the eliminations in each round, the format of the final and the number of teams that reach it.',
        ],
      },
    ],
    judging: [
      { name: 'Creativity', marks: 20, text: 'Originality and fresh ideas in the performance.' },
      { name: 'Choreography', marks: 20, text: 'Composition, formations, transitions and execution.' },
      { name: 'Stage Presence', marks: 20, text: 'Confidence, energy, expression and audience connect.' },
      { name: 'Ideation', marks: 20, text: 'Strength of the concept and how clearly it is presented.' },
      { name: 'Costume', marks: 20, text: 'Suitability and overall look.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹15,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹12,000', also: 'certificate' },
    ],
    close:
      'Bring your moves, own the battle and let your rhythm speak louder than words. Your style. Your energy. Your Freestyle Frenzy!',
  },
  rangmanch: {
    fee: '₹2,099',
    team: '5 to 20 members (maximum 15 actors)',
    mode: 'Offline',
    about: [
      'Our stage play event at Uphoria 2027 is a celebration of the essence of storytelling - a realm where creativity, talent, and passion converge. It is here that gripping dramas, uproarious satires, and thought-provoking acts transcend the ordinary, weaving tales that stir the soul and ignite the imagination.',
      'Uphoria promises an immersive journey into the art of theatre, offering a vibrant stage for performers to awaken the senses and captivate hearts.',
      'Assemble your troupe, craft your narratives, and breathe life into them with the finesse of actors and the vision of skilled directors, transforming scripts into unforgettable theatrical spectacles.',
    ],
    rounds: [
      {
        title: 'Single Round',
        text: '30 to 70 minutes per team',
        points: [
          'Each team performs for a minimum of 30 minutes and a maximum of 70 minutes.',
          'Slot order will be decided by lottery.',
          'Going over the time limit will incur a penalty.',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration Fee is ₹2099 (strictly non-refundable and non-transferable).',
          'Team Limit is 20 persons, inclusive of backstage assistants, actors and accompanists. One team can have a maximum of 15 actors.',
          'Time Limit will be Minimum 30 minutes to maximum 70 minutes. Exceeding the time limit will result in a penalty.',
          'The play could be in English, Hindi, bilingual, or a musical drama.',
          'The performance can be an original or an adaptation. There are no constraints regarding that.',
          'A team can have five backstage / props managers, one light in-charge, one sound in-charge and a round-up artist (if any; they must be registered).',
          'Teams must also provide the name of the Director (who may or may not be an actor in the play itself).',
          'Teams have to bring their own props and costumes. No costumes or related items will be provided by the organising committee.',
          'Backdrop video for performance: No backdrop set.',
          'Inappropriate content, religious blasphemy and vulgarity / obscenity will NOT be tolerated. Vulgarity, obscenity or any inappropriate behaviour will lead to immediate disqualification.',
          'Use of flammable substances such as candles, matches, cigarettes, or any alcoholic product during the performance on stage is not allowed and will result in disqualification.',
          'Stage Safety: No fluid, flame, powders, glitters, sharp objects or any materials that may damage or tamper with the stage / venue are allowed.',
          'Violation of any rules or failure to follow the time limit will result in penalties or disqualification.',
          'Teams must follow the time limits and strictly stick to their theme. Teams shall be penalised for not doing so.',
          'All slotting will be done through a lottery system.',
          'Participants must be current college students. Teams should consist of performers from one college only.',
          'The organising team reserves the right to change and modify the rules.',
          'The decision of the judge will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'The teams are responsible for their dresses, makeup and background music. No last-minute requests for requirements will be provided by the organising committee.',
          'Teams are required to make specific demands regarding lights or smoke (if any) in advance, in documented format by mail. They are also suggested to keep a printable copy of the same demands with them, to avoid last-minute hassles.',
          'Being an inter-collegiate festival, external help in any form, whether choreography, design or make-up, is strictly forbidden. If brought to the notice of the coordinators, the team stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach at least 2 hours before the competition. Entry after that will not be allowed, and the participation of the team arriving late will be cancelled.',
          'Participants are required to use their own props for the event. Any request will not be entertained.',
          'Green rooms will be provided to the teams subject to availability on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. All teams should ensure they are not carrying any such substance; if found guilty, the team will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Teams must submit a PDF file in advance containing: Name of College, List of Participants and Script.',
          'Teams have to provide a PDF of all the props to the committee before the event.',
          'Audios should be emailed to ansh.club@bennett.edu.in by 20 January 2027. Audios for the event should be provided to the organising committee 1 week in advance.',
          'Participants should carry their final audio in a pen drive as well.',
          'Teams are required to make specific demands (if any) regarding tables or chairs at least 7 days prior, in documented format by mail. They are also suggested to keep a printable copy of the same demands with them, to avoid last-minute hassles.',
        ],
      },
    ],
    judging: [
      {
        name: 'Acting',
        marks: 40,
        text: 'Acting forms the core of any play, and the skill and talent of the performers are crucial for its success.',
        head: true,
      },
      {
        name: 'Character portrayal',
        marks: 30,
        text: 'How effectively the actors embody and immerse themselves in their assigned roles.',
      },
      {
        name: 'Voice clarity and energy',
        marks: 10,
        text: 'Dialogues must be audible to all, and the actors should demonstrate an appropriate energy level to enhance communication and performance impact.',
      },
      {
        name: 'Direction',
        marks: 30,
        text: 'The director plays a pivotal role in shaping the play, often as its unsung hero. Their vision significantly influences the play’s success.',
        head: true,
      },
      { name: 'Blocking', marks: 15, text: 'Effective utilisation of the stage space.' },
      {
        name: 'Attention to detail',
        marks: 15,
        text: 'This includes lighting, the accurate depiction of the play’s era, and the organisation of scenes.',
      },
      {
        name: 'Stage Production',
        marks: 30,
        text: 'The visual and technical elements of the play are essential to captivating the audience and leaving a lasting impression.',
        head: true,
      },
      { name: 'Costumes', marks: 10, text: 'The actors’ attire should align with their characters.' },
      { name: 'Props', marks: 10, text: 'Creative and efficient use of props to enhance storytelling.' },
      {
        name: 'Music and lighting',
        marks: 10,
        text: 'Background music and lighting should complement the play’s mood and help convey emotions effectively.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹20,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹15,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹10,000', also: 'certificate' },
    ],
    close: 'Where stories come alive, emotions take centre stage, and every performance leaves a lasting impression.',
  },
  aagaaz: {
    fee: '₹1,599',
    team: '8 to 25 members',
    mode: 'Offline',
    about: [
      'Aagaaz, the art of Nukkad Natak, is a celebration of theatre, expression, and the power of storytelling. It brings together passionate performers who use the streets as their stage and their voices as instruments of change.',
      'Through powerful dialogues, energetic performances, expressive movements, and thought-provoking narratives, participants shed light on social realities, cultural issues, and contemporary challenges.',
      'More than just a theatrical competition, Aagaaz is a platform where creativity meets purpose, stories spark conversations, and performances leave a lasting impact.',
    ],
    rounds: [
      {
        title: 'Final Round',
        text: '15–25 minutes per team',
        points: [
          'There will be only 1 Final Round (offline).',
          'Time required per team: 15–25 minutes (going over time will incur a penalty).',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration Fee is ₹1,599.(strictly non-refundable and non-transferable).',
          'Team Limit is 8–25 persons per team.',
          'Time Limit will be 15–25 minutes (going over time will incur a penalty).',
          'Teams will be heavily penalised if they exceed the time limit.',
          'Obscenity of any kind is not allowed and may lead to disqualification.',
          'You cannot play any recorded music using mobile phones or tapes.',
          'Teams are STRICTLY prohibited from mentioning their college names during the performance by any medium. Any team doing so will be awarded a high penalty.',
          'Plays can be based on any theme, but since they are performed at public venues, inappropriate content, blasphemy, or content defaming any political party or religious group is STRICTLY prohibited.',
          'Eligibility: Participants must be current college students. Teams should consist of performers from one college only.',
          'The organising team reserves the right to change and modify the rules.',
          'The decision of the judges will be final and binding.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'The teams are responsible for their dresses, makeup and background music. No last-minute requests for requirements will be provided by the organising committee.',
          'Being an inter-collegiate festival, external help in any form, whether choreography, design or make-up, is strictly forbidden. If brought to the notice of the coordinators, the team stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach at least 2 hours before the competition. Entry after that will not be allowed, and the participation of the team arriving late will be cancelled.',
          'Participants are required to use their own props for the event. Any request will not be entertained.',
          'Green rooms will be provided to the teams subject to availability on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. All teams should ensure they are not carrying any such substance; if found guilty, the team will be immediately disqualified.',
        ],
      },
    ],
    judging: [
      { name: 'Synchronization', marks: 10, text: '' },
      { name: 'Stage Utilisation', marks: 10, text: '' },
      { name: 'Creativity', marks: 10, text: '' },
      { name: 'Choreography', marks: 10, text: '' },
      { name: 'Coordination', marks: 10, text: '' },
      { name: 'Energy Level', marks: 10, text: '' },
      { name: 'Expression', marks: 10, text: '' },
      { name: 'Instruments and Props', marks: 10, text: '' },
      { name: 'Innovation and Presentation', marks: 10, text: '' },
      { name: 'The overall impact on the Crowd', marks: 10, text: '' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹25,000', also: 'certificates' },
      { place: '1st Runner Up', prize: '₹15,000', also: 'certificates' },
      { place: '2nd Runner Up', prize: '₹12,000', also: 'certificates' },
    ],
    close: 'Step into the spotlight, raise your voice, and let your performance become the beginning of a change.',
  },
  abhinay: {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Step into the spotlight and let your solo performance speak volumes!',
      'The Mono Act Competition is a stage for individuals to showcase their acting prowess and storytelling abilities through a single-character performance.',
      'With nothing but your expressions, voice and creativity, captivate the audience and judges in this unique theatrical challenge!',
    ],
    rounds: [
      {
        title: 'Final Round',
        text: '6 to 8 minutes per participant',
        points: [
          'Each participant performs for 6 to 8 minutes.',
          'Slot order will be decided by lottery.',
          'Going over the time limit will incur a penalty.',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration Fee ₹349 (strictly non-refundable and non-transferable).',
          'Team Limit is 1 person per entry.',
          'The time limit will be 6 to 8 minutes. Going over time will incur a penalty.',
          'The language used can be Hindi, English or bilingual.',
          'The script should be original/self-written. If found indulging in any such practices, it would result in disqualification of the team.',
          'More than one participant from the same college is allowed, but there should not be any similarities in the script.',
          'The contestant is required to bring their own props.',
          'Vulgarity is strictly prohibited. Obscenity of any kind is not allowed and will lead to immediate disqualification.',
          'Use of flammable substances such as candles, matches, cigarettes, or any alcoholic product during the performance on stage is not allowed and will result in disqualification.',
          'Any kind of fluid, flame, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material which has the possibility of tampering with or damaging the stage is strictly not allowed.',
          'Pre-recorded music should be brought in a pen drive in .mp3 format only and should be submitted to the organising team 7 days before the competition. No change in the audio will be entertained after that.',
          'No backdrops are allowed.',
          'Participants must follow the time limits and strictly stick to their theme. Participants shall be penalised for not doing so.',
          'All slotting will be done through a lottery system.',
          'The organising team reserves the right to change and modify the rules.',
          'The decision of the judge will be final and binding.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'The participants are responsible for their dresses, makeup and background music. No last-minute requests for requirements will be provided by the organising committee.',
          'Participants are required to make specific demands regarding lights or smoke (if any) in advance, in documented format by mail. They are also suggested to keep a printable copy of the same demands with them, to avoid last-minute hassles.',
          'Being an inter-collegiate festival, external help in any form, whether choreography, design or make-up, is strictly forbidden. If brought to the notice of the coordinators, the participant would stand disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach at least 2 hours before the competition. Entry after that will not be allowed, and the participation of the participant arriving late will be cancelled.',
          'Participants are required to use their own props for the event. Any requests will not be entertained.',
          'Green rooms will be provided to the participants subject to availability on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus. All participants should ensure they are not carrying any such substance; if found guilty, the participant will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Participants will have to submit a PDF file in advance containing the following details: name of college, name of participant and script.',
          'Audios should be emailed to ansh.club@bennett.edu.in by 20 January 2027.',
          'Participants should carry their final audio in a pen drive as well.',
        ],
      },
    ],
    judging: [
      { name: 'Acting', marks: 40, text: '' },
      { name: 'Script', marks: 15, text: '' },
      { name: 'Direction', marks: 15, text: '' },
      { name: 'Lights and Music', marks: 10, text: '' },
      { name: 'Overall Impact', marks: 20, text: '' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹8,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹5,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹3,000', also: 'certificate' },
    ],
    close: 'One performer, countless emotions, and a stage where every expression tells a story.',
  },
  improvleela: {
    fee: '₹999',
    team: '3 to 5 members',
    mode: 'Offline',
    about: [
      'Get ready for an electrifying battle of quick wit, creativity, and spontaneity! The Improv Competition challenges participants to think on their feet, craft stories, and deliver hilarious or heartwarming performances-all without a script. It’s unscripted, unpredictable, and undeniably fun!',
    ],
    rounds: [
      {
        title: 'Improv',
        text: '',
        points: [
          'Each team performs for 6 minutes.',
          'The theme will be given on the spot.',
          'Slot order will be decided by lottery.',
        ],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is₹999 (strictly non-refundable and non-transferable.)',
          'Accompanists should be within the team size.',
          'Teams must follow the time limits and strictly stick to their theme. Teams shall be penalized for not doing so',
          'All the slotting will be done by a lottery system.',
          'Any form of obscenity or offensive content will lead to immediate disqualification.',
          'Any kind of fluid, flame, powders, glitter, coloured smoke bombs, heavy or sharp objects or any material that has the possibility of tampering with or damaging the venue, tables or gaming equipment is STRICTLY not allowed.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
          'Pre-recorded music should be brought in a pen drive in .mp3 format only and should be submitted to our team 7 days prior to the competition. No change in the audio will be entertained post that.',
          'Backdrops are not Allowed',
          'The organizing team reserves the right to change and modify the rules.',
          'Teams must follow the assigned time slots and adhere to all event guidelines.',
          'The organising team will not be responsible for any damage or loss of personal belongings.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judge will be final and binding.',
          'Violation of any rule or failure to follow the time limit will result in penalties or disqualification.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants are required to use their own props for the event. Any request will not be entertained.',
          'All participants are required to arrive at least 2 hours prior to the competition. Entry post that time will not be allowed, and the participation of the team arriving late will be cancelled.',
          'Green rooms will be provided to the teams, subject to availability and on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on the campus; thus, all the teams should ensure they are not carrying any such substance; if found guilty, the team will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: ['Players must carry a valid college ID card and their registration confirmation'],
      },
    ],
    judging: [
      { name: 'Acting', marks: 20, text: '' },
      { name: 'Humour', marks: 20, text: '' },
      { name: 'Spontaneity', marks: 20, text: '' },
      { name: 'Screenplay', marks: 20, text: '' },
      { name: 'Overall Impact', marks: 20, text: '' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹12,000', also: 'certificates' },
      { place: '1st Runner Up', prize: '₹7,000', also: 'certificates' },
      { place: '2nd Runner Up', prize: '', also: 'Certificates' },
    ],
    close: 'Forget rehearsed lines; let’s see if your spontaneity can steal the show!',
  },
  supernova: {
    fee: '₹2,999',
    team: '8 to 25 members',
    mode: 'Offline',
    about: [
      'Supernova is where fashion meets creativity, confidence and the art of storytelling. It is a spectacular runway experience that brings together talented fashion teams to showcase their imagination, individuality and artistic expression.',
      'From breathtaking outfits and striking makeup to captivating choreography and powerful stage presence, every element comes together to create a visual spectacle. With an open theme, teams have the freedom to bring their unique concepts to life through fashion, music, props and performance.',
      'Supernova is more than just a fashion show; it is a celebration of innovation, style and self-expression. Step onto the runway, make a statement and leave the audience mesmerised!',
    ],
    rounds: [
      {
        title: 'Fashion Show Round',
        text: 'Each team gets a maximum of 15 minutes, including stage setup. The theme is open.',
        points: ['Teams will be judged on their costumes and on the act or performance they present on stage.'],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹2,999 per team (strictly non-refundable and non-transferable).',
          'Minimum 8 and maximum 25 members, inclusive of models, choreographers, makeup artists and backstage crew.',
          'Open theme. Teams can choose any concept but must maintain thematic consistency throughout their performance.',
          'Maximum 15 minutes, inclusive of performance and stage setup. Exceeding the time limit may result in penalties.',
          'Teams must arrange their own costumes, makeup, music and props, and bring them fully prepared. No costume or prop making will take place at the venue.',
          'External professional assistance in choreography, costume design or makeup is strictly prohibited.',
          'Any form of obscenity or offensive content will lead to immediate disqualification.',
          'Use of flames, fluids, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'Audio (MP3) and backdrop videos must be submitted through a Drive link 7 days before the competition. No changes will be entertained after submission.',
          'It is mandatory to bring the final audio and video on a pen drive on the day of the competition.',
          'Teams must follow the assigned time slots and adhere to all event guidelines.',
          'The organising team will not be responsible for any damage, loss or theft of costumes, props or personal belongings.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Teams are responsible for arranging their own costumes, makeup, props and background music.',
          'No last-minute requests for additional resources will be entertained.',
          'Lighting and smoke requirements, if any, must be communicated in advance through email in a documented format.',
          'External professional help in choreography, costume design or makeup is strictly prohibited and may result in disqualification.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All teams must arrive at least 2 hours before their scheduled performance.',
          'Only registered participants will be allowed backstage.',
          'Participants must use their own props. Last-minute requests for props or other arrangements will not be entertained.',
          'Green rooms will be provided subject to availability on a first-come, first-served basis.',
          'Smoking, e-cigarettes and vaping are strictly prohibited on campus. Violation will lead to immediate disqualification.',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Every team must incorporate headgear as an accessory in at least three outfits. The headgear must complement the outfit and align with the chosen theme or narrative.',
          'Creative set props that enhance the theme, atmosphere and overall presentation are encouraged but are not compulsory.',
        ],
      },
    ],
    judging: [
      {
        name: 'Synchronisation and Coordination',
        marks: 10,
        text: 'The team’s ability to perform in sync, with proper timing, coordination and uniformity throughout the performance.',
      },
      {
        name: 'Stage Utilisation',
        marks: 10,
        text: 'How effectively the team uses the stage space, including formations, movements, positioning and transitions.',
      },
      {
        name: 'Props Used',
        marks: 10,
        text: 'Effective and creative use of props, and how well they complement the act and theme.',
      },
      {
        name: 'Choreography and Ramp Walk',
        marks: 10,
        text: 'Creativity, execution, flow, confidence and coordination of the choreography and ramp walk.',
      },
      {
        name: 'Adherence to the Theme',
        marks: 10,
        text: 'How well the team follows, interprets and represents its theme.',
      },
      {
        name: 'Makeup and Styling',
        marks: 10,
        text: 'Overall makeup, hairstyles, grooming and styling, and how well they align with the theme.',
      },
      {
        name: 'Expression',
        marks: 10,
        text: 'Confidence, facial expressions, body language, and the ability to convey emotions and connect with the audience.',
      },
      {
        name: 'Costumes and Props',
        marks: 10,
        text: 'Creativity, uniqueness, presentation and overall quality of costumes and props, and their relevance to the theme.',
      },
      {
        name: 'Innovation and Presentation',
        marks: 10,
        text: 'Originality, creativity, uniqueness and overall presentation of the concept and performance.',
      },
      {
        name: 'Overall Impact on the Crowd',
        marks: 10,
        text: 'The ability to engage, entertain and impress the audience and create a memorable experience.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹40,000', also: 'certificates' },
      { place: '1st Runner Up', prize: '₹20,000', also: 'certificates' },
      { place: '2nd Runner Up', prize: '₹15,000', also: 'certificates' },
    ],
    close:
      'Bring your vision to the runway, own the spotlight and let your creativity speak. The stage is yours. Make it Supernova!',
  },
  'mr-ms-uphoria': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Mr. & Ms. Uphoria is a personality and talent-based competition designed to celebrate confidence, individuality, creativity, stage presence and self-expression. The event aims to provide participants with a platform to showcase their fashion sense, unique talents, communication skills and overall personality.',
      'The competition will consist of three exciting rounds, each designed to evaluate a different aspect of the participants. From making a striking first impression on the ramp to showcasing their individual talents and demonstrating their confidence and intelligence through a question-and-answer round, participants will be evaluated on their overall performance.',
    ],
    rounds: [
      {
        title: 'Ramp Walk (1 minute)',
        text: 'Participants will walk the ramp individually, showcasing their confidence, personality, style and stage presence. This round will focus on their walk, expressions, posture, presentation and ability to carry themselves on stage.',
        points: [],
      },
      {
        title: 'Talent Round (1 minute 30 seconds – 2 minutes)',
        text: 'Participants will showcase their individual talents, highlighting their creativity and individuality. Talents may include singing, dancing, acting, poetry, instrumental performances, mimicry or any other approved skill.',
        points: [],
      },
      {
        title: 'Questionnaire Round (1 minute)',
        text: 'Shortlisted participants will participate in a question-and-answer round to assess their confidence, communication skills, presence of mind, opinions, personality and ability to articulate their thoughts.',
        points: ['5 girls and 5 boys will be shortlisted for this round.'],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹349/- (strictly non-refundable and non-transferable).',
          'Open theme. Participants can choose any concept but must maintain thematic consistency throughout their performance.',
          '1 minute 30 seconds to 2 minutes for the talent showcase round.',
          '1 person per entry. Accompanists are not allowed.',
          'No audio is needed for Round 1 (Ramp Walk). The organising team will provide the background music, and requests for individual tracks will not be entertained.',
          'Participants must arrange their own costumes, makeup, music and props.',
          'Participants must arrange their own props and other materials required for their talent performances, subject to prior approval.',
          'Any form of obscenity or offensive content will lead to immediate disqualification.',
          'Use of flames, fluids, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'Audio for Round 2 (Talent Round), in MP3 format, and backdrop videos must be submitted through a Drive link 7 days before the competition. No changes will be entertained after submission.',
          'It is mandatory to bring the final audio and video on a pen drive on the day of the competition.',
          'Violation of any rules or failure to follow the time limit will result in penalties or disqualification.',
          'Participants must follow the time limits and strictly adhere to their chosen theme. Failure to do so may result in penalties.',
          'Participants must follow the assigned time slots and adhere to all event guidelines.',
          'The organising team will not be responsible for any damage, loss or theft of costumes, props or personal belongings.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'The participants are responsible for their dresses, makeup and background music. No last minute requests for requirements will be provided by the organizing committee.',
          'Participants are required to make specific demands regarding lights or smoke ( if any) in advance in documented format by mail. They are also suggested to keep a printable copy of the same demands with them, to avoid last minute hassles.',
          'Being an inter collegiate festival, an external help in any form whether be choreography, design or make up is strictly forbidden. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants are required to use their own props for the event. Any request will not be entertained.',
          'All participants are required to reach at least 2 hours prior to the competition. Entry post that will not be allowed and the participation of anyone arriving late will be cancelled.',
          'Green rooms will be provided to the participants, subject to availability and on a first-come, first-served basis.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on the campus; thus, all participants should ensure they are not carrying any such substance. If found guilty, the participant will be immediately disqualified.',
        ],
      },
    ],
    judging: [
      { name: 'Round 1 – Ramp Walk', marks: 30, text: '', head: true },
      { name: 'Confidence and stage presence', marks: 10, text: '' },
      { name: 'Walk, posture and expressions', marks: 10, text: '' },
      { name: 'Styling and overall presentation', marks: 10, text: '' },
      { name: 'Round 2 – Talent Round', marks: 30, text: '', head: true },
      { name: 'Talent and skill execution', marks: 10, text: '' },
      { name: 'Creativity and originality', marks: 10, text: '' },
      { name: 'Confidence and audience engagement', marks: 10, text: '' },
      { name: 'Round 3 – Questionnaire Round', marks: 40, text: '', head: true },
      { name: 'Communication skills', marks: 10, text: '' },
      { name: 'Confidence and presence of mind', marks: 10, text: '' },
      { name: 'Content and relevance of answer', marks: 10, text: '' },
      { name: 'Originality and personality', marks: 10, text: '' },
    ],
    prizes: [
      { place: 'Mr. Uphoria', prize: '₹5,000', also: 'certificate, sash' },
      { place: 'Ms. Uphoria', prize: '₹5,000', also: 'certificate, sash, crown' },
    ],
    close: '',
  },
  'cosplay-couture': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'A one-day, on-campus intercollege cosplay competition celebrating costume craft, character accuracy and stage presence. Participants present their character on stage through a short walk and 2-3 signature poses. Judges evaluate costume construction, styling, portrayal, prop details and safe presentation.',
    ],
    rounds: [
      {
        title: 'Main Stage Round - Character Walk & Pose Showcase',
        text: 'Each participant takes the stage in lottery-assigned order, presents the character, performs 2-3 signature poses or a brief walk/stance/signature-dialogue, then exits for judging.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹349 (strictly non-refundable and non-transferable.)',
          'No accompanists are allowed.',
          'Theme is Cosplay based on characters from popular franchises and forms of media, including anime, manga, movies, television series, superheroes (Marvel, DC, etc.), video games, comics, and other elements of popular culture. Original character interpretations and creative adaptations are also permitted, provided they are recognisably inspired by an established fictional universe.',
          'The time limit will be 2 minutes per entry; exceeding the limit will result in a point penalty.',
          'Participants must follow the time limits and strictly stick to their theme. Participants shall be penalized for not doing so.',
          'Any kind of fluid, flame, powders, glitter, coloured smoke bombs, heavy or sharp objects or any material which has the possibility of tampering/damaging the stage is STRICTLY not allowed.',
          'All the slotting will be done by a lottery system.',
          'Obscenity of any kind is not allowed and will lead to immediate disqualification.',
          'Pre-recorded music should be brought in a pen drive in .mp3 format only and should be submitted to our team 7 days before the competition. No change in the audio will be entertained post that.',
          'The backdrop video for the performance should be submitted 7 days prior to the competition. No change in the backdrop video will be entertained after that time.',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'Participants must follow stage-manager cues for entry and exit.',
          'Participants must bring their own cosplay costume and props, already made/ready. No costume or prop will be provided by the organisers, and no making of props will be allowed at the venue.',
          'Sharp props, real/metal weapons or any prop that can cause injury or damage the stage are not allowed.',
          'All large props must be approved by the event coordinators before the event. Participants who are unsure about a prop (e.g. heavy, pointed or weapon-like props) must also check with them in advance. Props that are not approved in advance may be refused entry at check-in, and the organisers’ decision will be final.',
          'Costumes must provide decent coverage suitable for a college campus.',
          'Vulgarity, obscenity or inappropriate behaviour will result in immediate disqualification.',
          'The organizing team reserves the right to change and modify the rules.',
          'The decision of the judges will be final and binding.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Participants are responsible for their costumes, makeup and props. No last-minute requests for additional requirements will be entertained.',
          'Requests for specific lighting must be sent in advance by email in documented format; bring a printed copy on event day.',
          'External help in choreography, design or makeup is prohibited. Violation may lead to disqualification.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants must report at least 2 hours before the competition. Late arrivals may have their participation cancelled.',
          'Changing rooms will be provided subject to campus allocation and first-come, first-served availability.',
          'Smoking, e-cigarettes and vapes are prohibited on campus; violations may lead to immediate disqualification.',
        ],
      },
    ],
    judging: [
      {
        name: 'Costume Craft, Styling & Accuracy',
        percent: 35,
        text: 'Character fidelity, construction, wig styling and accessories.',
      },
      {
        name: 'Stage Presence & Character Portrayal',
        percent: 25,
        text: 'Composure, posture, expression and presentation.',
      },
      { name: 'Prop & Detail Execution', percent: 20, text: 'Quality, durability and safe integration of props.' },
      {
        name: 'Creativity & Interpretation',
        percent: 20,
        text: 'Originality, creative adaptation and interpretation of the chosen character.',
      },
    ],
    prizes: [{ place: 'Winner', prize: '₹8,000', also: 'certificate' }],
    close: 'Got the looks, the moves, and the character? It’s time to cosplay your way into the spotlight!',
  },
  'bardic-battles': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Bardic Battles is a celebration of English poetry, where words take centre stage and every participant gets the chance to bring a poem to life. There is no prompt or topic: participants choose and prepare their poem in advance, and may perform either an original poem written by themselves or an existing poem written by another poet, entirely in English. Participants may carry a piece of paper or their phone to read from while performing. The event welcomes different styles, themes and interpretations, giving every speaker the freedom to express themselves through the power of poetry.',
      'From heartfelt verses to powerful imagery and thought-provoking words, each performance is an opportunity to connect with the audience and leave a lasting impression. Whether the poem is personal or borrowed, the focus is on expression, delivery and the ability to make the words resonate.',
    ],
    rounds: [
      {
        title: 'Bardic Battles round',
        text: 'Each participant performs one English poem of their choice, either an original poem written by themselves or an existing poem by another poet, within a maximum time limit of 3 minutes. No prompt or topic is given; participants prepare their poem in advance and may read from a piece of paper or their phone. The judge scores every participant on the marking sheet, and the three highest scores win.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹349 (strictly non-refundable and non-transferable.)',
          'The theme is English poetry. No prompt or topic is given. Participants may recite an original poem written by themselves or an existing poem written by another poet.',
          'The time limit will be 3 minutes (maximum) of recitation time per participant. Going over time will incur a penalty.',
          'Participants must be current college students. Participation is individual.',
          'Participants may carry a piece of paper or their phone to read their poem while reciting.',
          'Participants may carry a piece of paper or their phone and read from it while reciting.',
          'Each participant will recite one English poem of their choice, prepared in advance, either an original poem written by them or an existing poem written by another poet. No prompt or topic is given.',
          'Participants should come in regular, decent attire.',
          'Vulgarity, obscenity, or any inappropriate behaviour will lead to immediate disqualification.',
          'Any material that may damage or tamper with the venue is strictly not allowed.',
          'The organising team will not be responsible for any damage, loss or theft of costumes, props or personal belongings.',
          'Violation of any rules or failure to follow the time limit will result in penalties or disqualification.',
          'All the slotting will be done randomly.',
          'The participant must recite a complete poem and may not switch to an unrelated piece during the performance.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Participants must register before the deadline announced by the organizing team. No changes to the participant list will be accepted after the deadline.',
          'Being an intercollegiate festival, external help in any form is strictly forbidden. A participant who presents a poem as their own must have written it themselves. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
          'The organizing committee will entertain no last-minute requests for requirements',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach the venue at least 2 hours prior to the competition. Entry post that will not be allowed and the participation of a participant arriving late will be cancelled.',
          'Participants must carry a valid college ID card.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on the campus; thus, all the participants should ensure they are not carrying any such substance; if found guilty, the participant will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: ['No prompt or topic is given. Participants choose their own English poem and prepare it in advance'],
      },
    ],
    judging: [
      { name: '', text: 'Each participant is scored individually by the judge out of 10 on every criterion below.' },
      {
        name: 'Poetic Content and Expression',
        marks: 10,
        text: 'The quality of the chosen poem and how effectively its meaning and emotion are conveyed.',
      },
      {
        name: 'Language and Pronunciation',
        marks: 10,
        text: 'Clarity, fluency and pronunciation while reciting in English.',
      },
      {
        name: 'Emotional Connect',
        marks: 10,
        text: 'How effectively the participant conveys the mood and emotions of the poem.',
      },
      { name: 'Delivery', marks: 10, text: 'How clear, well-paced and audible the recitation is.' },
      {
        name: 'Voice Modulation',
        marks: 10,
        text: 'Effective use of tone, pauses and variation in voice to enhance the recitation.',
      },
      { name: 'Stage Presence', marks: 10, text: 'Confidence, composure and engagement during the performance.' },
      {
        name: 'Tie-breaker',
        text: 'In case of a tie, the participant with the higher score in Poetic Content and Expression will be ranked higher. If the tie still remains, the judge will decide.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹4,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close: 'Got poetry in your soul and magic on your tongue? It’s time to own the stage!',
  },
  'mehfil-e-alfaaz': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Mehfil-e-Alfaaz is a Hindi/Urdu poetry recitation event celebrating the beauty, emotion and expression of Hindi poetry. There is no prompt or topic: participants choose and prepare their poem in advance, and may recite either a poem written by themselves or an existing poem by another poet, provided the entire piece is in Hindi/Urdu. Participants may carry a piece of paper or their phone to read from while reciting. Whether it is heartfelt, powerful, romantic, reflective or playful, participants are welcome to bring poetry to life through their own voice and expression.',
    ],
    rounds: [
      {
        title: 'Poetry Recitation Round',
        text: 'Each participant will recite one Hindi/Urdu poem or poetic piece of their choice, either self-written or an existing poem by another poet. No prompt or topic is given; participants prepare their piece in advance and may read from a piece of paper or their phone. Participants will be judged individually, and the three highest individual scores will win.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹349 (strictly non-refundable and non-transferable.)',
          'The theme is Hindi/Urdu poetry. No prompt or topic is given. Participants may recite their own original piece or an existing piece written by another poet. The entire recitation must be in Hindi/Urdu.',
          'The time limit will be a maximum of 3 minutes per participant. There is no minimum time limit. Exceeding the maximum time will incur a penalty.',
          'The order of participants will be decided through a lottery system.',
          'Participants may carry a piece of paper or their phone and read from it while reciting.',
          'The timekeeper will signal when a participant reaches the time limit. Any recitation that runs more than 15 seconds over the 3-minute limit will be stopped and will attract a deduction of 2 marks from that participant’s total.',
          'Participants are marked individually. A participant’s score will depend on their own recitation and performance.',
          'Participants must be current college students',
          'Participants should come in regular, decent attire',
          'Vulgarity, obscenity, or any inappropriate behaviour will lead to immediate disqualification. Participants must ensure that their chosen poem and presentation remain appropriate for the event.',
          'Use of flames, fluids, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'Any material that may damage or tamper with the venue is strictly not allowed.',
          'Violation of any rules or failure to follow the time limit will result in penalties or disqualification.',
          'Exceeding the maximum time will result in a penalty.',
          'The order of participants will be decided randomly.',
          'Teams must follow the assigned time slots and adhere to all event guidelines.',
          'The organising team will not be responsible for any damage, loss or theft of costumes, props or personal belongings.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
          'The judge will mark each participant on the printed marking sheet immediately after the recitation. Final ranking will be based on the individual scores of all participants.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Participants must register before the deadline announced by the organizing team. No changes to the participant list will be accepted after the deadline.',
          'Being an inter collegiate festival, external help in any form is strictly forbidden. A participant who presents a poem as their own must have written it themselves. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
          'No last minute requests for requirements will be entertained by the organizing committee',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach the venue at least 2 hours prior to the competition. Entry post that will not be allowed and the participation of a participant arriving late will be cancelled.',
          'Participants must carry a valid college ID card.',
          'Smoking or carrying e-cigarettes or vape is not allowed in the campus thus all the participants should ensure they are not carrying any such substance, if found guilty the participant will be immediately disqualified',
        ],
      },
      {
        title: 'What to bring and send',
        items: [
          'Participants may choose their own Hindi/Urdu poem or poetic piece. The entire recitation must be in Hindi/Urdu.',
        ],
      },
    ],
    judging: [
      { name: '', text: 'Each participant is scored individually by the judge out of 10 on every criterion below.' },
      {
        name: 'Poetic Content and Expression',
        marks: 10,
        text: 'The quality of the chosen poem and how effectively its meaning and emotion are conveyed.',
      },
      {
        name: 'Language and Pronunciation',
        marks: 10,
        text: 'Clarity, fluency and pronunciation while reciting in Hindi/Urdu.',
      },
      {
        name: 'Emotional Connect',
        marks: 10,
        text: 'How effectively the participant conveys the mood and emotions of the poem.',
      },
      { name: 'Delivery', marks: 10, text: 'How clear, well-paced and audible the recitation is.' },
      {
        name: 'Voice Modulation',
        marks: 10,
        text: 'Effective use of tone, pauses and variation in voice to enhance the recitation.',
      },
      { name: 'Stage Presence', marks: 10, text: 'Confidence, composure and engagement during the performance.' },
      {
        name: 'Tie-breaker',
        text: 'In case of a tie, the participant with the higher score in Poetic Content and Expression will be ranked higher. If the tie remains, the judge will decide.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹4,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close: 'Kuch alfaaz aapke, kuch ehsaas hamare — chaliye mehfil mein dilon ko jeet lein saare!',
  },
  'jam-just-a-minute': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'JAM is the ultimate test of quick thinking. A participant gets one random prompt, thirty seconds to gather their thoughts, and exactly one minute to make it count. The prompts roam freely across politics, entertainment, literature, sports and sci-fi, so the same speaker who is ready to analyse a cricket final might be asked to defend a time-travel paradox.',
      'There is no script, no safety net and no time to panic. The best speakers will turn a strange prompt into a story, a joke or a sharp argument that the audience remembers. JAM is fast, funny and unpredictable, which makes it a perfect break from the loud events of the fest.',
    ],
    rounds: [
      {
        title: 'JAM round',
        text: 'Each participant draws one random prompt, gets 30 seconds of preparation time, then speaks on it for 1 minute. The judge scores every participant on the marking sheet, and the three highest scores win.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹349 (strictly non-refundable and non-transferable.)',
          'The theme of the event is Random prompts from diverse domains such as politics, entertainment, literature, sports and sci-fi.',
          'The time limit is 30 seconds of preparation time and 1 minute of speaking time per participant.',
          'The order of participants will be decided through a lottery system.',
          'Participants must be current college students',
          'Participants should come in regular, decent attire',
          'Vulgarity, obscenity, or any inappropriate behaviour will lead to immediate disqualification. Participants must ensure that their chosen poem and presentation remain appropriate for the event.',
          'Use of flames, fluids, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'Any material that may damage or tamper with the venue is strictly not allowed.',
          'Violation of any rules or failure to follow the time limit will result in penalties or disqualification.',
          'Teams must follow the assigned time slots and adhere to all event guidelines.',
          'The organising team will not be responsible for any damage or loss of props or personal belongings.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
          'Final ranking will be based on the individual scores of all participants.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Participants must register before the deadline announced by the organizing team. No changes to the participant list will be accepted after the deadline.',
          'In this intercollegiate festival, external help in any form is strictly forbidden. Participants may not receive prompts, hints or prepared content from anyone. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
          'No last-minute requests for requirements will be entertained by the organizing committee.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to reach the venue at least 2 hours prior to the competition. Entry post that will not be allowed and the participation of a participant arriving late will be cancelled.',
          'Participants must carry a valid college ID card.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on the campus;s thus, all the participants should ensure they are not carrying any such substance; if found guilty, the participant will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: ['Prompts will be kept confidential until the moment they are drawn.'],
      },
    ],
    judging: [
      { name: '', text: 'Each participant is scored by the judge out of 10 on every criterion below.' },
      {
        name: 'Relevance to the Prompt',
        marks: 10,
        text: 'How closely the speech stays on the prompt that was drawn.',
      },
      { name: 'Content Depth', marks: 10, text: 'How meaningful the points are, with real ideas rather than filler.' },
      {
        name: 'Fluency',
        marks: 10,
        text: 'How smoothly the participant speaks, without long pauses, repeated words or stumbling.',
      },
      { name: 'Creativity', marks: 10, text: 'How original or imaginative the take on the prompt is.' },
      { name: 'Confidence', marks: 10, text: 'How assured the participant looks and sounds while speaking.' },
      {
        name: 'Time Utilisation',
        marks: 10,
        text: 'How well the full minute is used, without finishing too early or running over.',
      },
      {
        name: 'Tie-breaker',
        text: 'In case of a tie, the participant with the higher score in Content Depth will be ranked higher. If the tie still remains, the judge will decide.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹4,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
      { place: '2nd Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close: 'Think fast, speak faster, and leave the audience speechless!',
  },
  'mandala-magic': {
    fee: '₹299',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Mandala Magic invites participants to explore the art of symmetry, patterns and intricate detailing through the creation of mandala artwork. Rooted in balance and repetition, this art form requires patience, precision and a keen eye for detail.',
      'Participants will create original mandala designs based on the given theme, showcasing their ability to transform simple geometric patterns into visually harmonious compositions.',
      'The event celebrates mindfulness, artistic discipline and the beauty of detailed craftsmanship.',
    ],
    rounds: [
      {
        title: 'Mandala Art Round',
        text: 'One final round, with no preliminary rounds. The theme is revealed on the spot, and you have 2 hours.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹299. (strictly non-refundable and non-transferable).',
          'This is an individual event. No team entries are allowed.',
          'The theme will be revealed on the spot at the beginning of the event and must be followed by all participants.',
          'Participants will get 2 hours to complete their mandala. Late submissions will not be accepted.',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'A4 Ivory sheets will be provided by the organisers. Participants must bring their own basic stationery and art supplies, such as pens, pencils, erasers, sharpeners, rulers, markers and other materials required for creating their artwork.',
          'Participants are not allowed to bring their own sheets. Only the A4 Ivory sheet provided by the organisers may be used.',
          'Digital art is strictly prohibited.',
          'All artwork must be created entirely during the event. Pre-made sketches, tracing, stencils or templates are strictly prohibited.',
          'Participants are encouraged to explore unique concepts, patterns, ideas, compositions and visual storytelling through their mandala artwork.',
          'Participants must maintain a tidy workspace during and after the competition.',
          'Fluids, flames, powders, glitter, coloured smoke bombs, heavy or sharp objects, or any material that may tamper with or damage the venue or stage are strictly prohibited.',
          'Obscenity of any kind is not allowed and will lead to immediate disqualification.',
          'Any misconduct, rule violation or use of prohibited materials may lead to immediate disqualification.',
          'The decision of the judges will be final and binding.',
          'The organising team reserves the right to change or modify the rules.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Being an inter-collegiate festival, external help in any form is strictly forbidden. If brought to the notice of the coordinators, the participant will be disqualified from the event.',
          'Participants are responsible for bringing their own art supplies. No last-minute requests for materials will be entertained by the organising committee.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to report at least 2 hours before the competition. Late arrivals will not be allowed to participate, and their participation may be cancelled.',
          'Smoking, carrying e-cigarettes or vaping is not allowed on campus. Any participant found violating this rule will be disqualified.',
        ],
      },
    ],
    judging: [
      {
        name: 'Creativity & Originality',
        marks: 30,
        text: 'Uniqueness of the design and originality of ideas used in creating the mandala.',
      },
      {
        name: 'Neatness & Clarity',
        marks: 25,
        text: 'Clean execution, clarity of patterns and overall neatness of the artwork.',
      },
      {
        name: 'Theme Relevance',
        marks: 20,
        text: 'How effectively the mandala represents and connects with the given theme.',
      },
      {
        name: 'Technique and Skills',
        marks: 15,
        text: 'Precision in creating intricate patterns and effective use of artistic techniques.',
      },
      {
        name: 'Presentation',
        marks: 10,
        text: 'Overall visual appeal, balance and completeness of the final artwork.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹5,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
    ],
    close:
      'Create patterns of balance, precision and imagination, and turn a simple sheet into a harmonious work of art!',
  },
  'tote-ally-painted': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Tote-ally Painted is a creative competition that allows participants to transform a plain canvas tote bag into a unique piece of art through colours, patterns and imagination. Participants are required to create an original design based on a theme announced prior to the event, showcasing their creativity, artistic skills and individual style.',
      'The event provides a platform for artists to express themselves through fabric painting while experimenting with colours, techniques and visual compositions.',
      'With an emphasis on creativity, originality and artistic expression, participants must complete their tote bag artwork within the prescribed time and follow the event guidelines.',
    ],
    rounds: [
      {
        title: 'Tote Bag Painting Round',
        text: 'One final round, with no preliminary round. The theme is announced one week before in the official WhatsApp group, and you have 2.5 hours.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹349 (strictly non-refundable and non-transferable).',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'This is an individual event. No team entries are allowed.',
          'The theme will be announced one week prior to the event through the official WhatsApp group and must be followed by all participants.',
          'Participants will get 2.5 hours to complete their tote bag painting. Late submissions will not be accepted.',
          'One plain canvas tote bag will be provided by the organisers. Participants must bring their own fabric paints, brushes, palettes, water containers and other permitted painting tools.',
          'Participants can take their painted tote bags home after the judging process.',
          'The use of digital devices or digital artwork is strictly prohibited.',
          'All artwork must be created entirely during the event. Pre-made artwork, tracing, stencils, templates and copied designs are strictly prohibited.',
          'Participants are encouraged to demonstrate creativity through their interpretation of the given theme, effective use of colours, detailing and overall presentation.',
          'Participants must maintain a tidy workspace during and after the competition.',
          'Any misconduct, rule violation or use of prohibited materials may lead to immediate disqualification.',
          'Fluids, flames, powders, glitter, coloured smoke bombs, heavy or sharp objects, or any material that may tamper with or damage the venue are strictly prohibited.',
          'Obscenity of any kind is not allowed and will lead to immediate disqualification.',
          'The decision of the judges will be final and binding. The organising team reserves the right to change or modify the rules.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'External help in any form is strictly forbidden. If brought to the notice of the coordinators, the participant may be disqualified from the event.',
          'Participants are responsible for bringing their own painting supplies and permitted tools. No last-minute requests for materials will be entertained by the organising committee.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to report at least 2 hours before the competition. Late arrivals will not be allowed to participate, and their participation may be cancelled.',
          'Smoking, carrying e-cigarettes or vaping is not allowed on campus. Participants found violating this rule will be disqualified.',
        ],
      },
    ],
    judging: [
      {
        name: 'Creativity & Originality',
        marks: 30,
        text: 'Uniqueness of the concept and originality of the artwork.',
      },
      {
        name: 'Theme Relevance',
        marks: 20,
        text: 'How effectively the design represents and connects with the announced theme.',
      },
      {
        name: 'Technique & Execution',
        marks: 20,
        text: 'Quality of paint application, control over painting techniques and overall execution.',
      },
      {
        name: 'Colour Combination & Detailing',
        marks: 15,
        text: 'Effective use of colours, blending and attention to finer details.',
      },
      {
        name: 'Neatness & Overall Presentation',
        marks: 15,
        text: 'Clean execution, finishing and overall visual appeal of the tote bag.',
      },
    ],
    prizes: [{ place: 'Winner', prize: '₹5,000', also: 'certificate' }],
    close:
      'Turn an ordinary tote into an extraordinary creation. Let your colours, patterns and imagination make a statement!',
  },
  'sketch-sprint': {
    fee: '₹299',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Sketch Sprint is an artistic challenge that brings ideas to life through lines, shades, textures and proportions. Participants are required to create an original sketch based on a theme revealed at the venue, demonstrating their understanding of form, composition and visual representation.',
      'The event provides a platform for artists to showcase their observation skills, technical abilities and individual artistic styles while turning ordinary subjects into compelling visual interpretations.',
      'With an emphasis on creativity, originality and visual expression, participants must develop their artwork within the prescribed time and follow the event guidelines.',
    ],
    rounds: [
      {
        title: 'Sketching Round',
        text: 'One final round, with no preliminary round. The theme is revealed on the spot, and you have 2 hours.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹299 (strictly non-refundable and non-transferable).',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'This is an individual event. No team entries are allowed.',
          'The theme will be revealed on the spot at the beginning of the event and must be followed by all participants.',
          'Participants will get 2 hours to complete their sketch. Late submissions will not be accepted.',
          'Standard drawing sheets will be provided by the organisers. Participants must bring their own basic stationery and sketching supplies, such as pens, pencils, erasers, sharpeners, rulers and other materials required for creating their artwork.',
          'Colour pencils and markers are not allowed. Digital art is strictly prohibited.',
          'Participants are not allowed to bring their own sheets. Only the drawing sheet provided by the organisers may be used.',
          'All artwork must be created entirely during the event. Pre-made sketches, tracing, stencils, templates and reference images are strictly prohibited.',
          'Participants are encouraged to demonstrate creativity through their interpretation of the given theme and effective use of lines, shading, textures, proportions and overall composition.',
          'Participants must maintain a tidy workspace during and after the competition.',
          'Any misconduct, rule violation or use of prohibited materials may lead to immediate disqualification.',
          'Fluids, flames, powders, glitter, coloured smoke bombs, heavy or sharp objects, or any material that may tamper with or damage the venue are strictly prohibited.',
          'Obscenity of any kind is not allowed and will lead to immediate disqualification.',
          'The decision of the judges will be final and binding. The organising team reserves the right to change or modify the rules.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'External help in any form is strictly forbidden. If brought to the notice of the coordinators, the participant may be disqualified from the event.',
          'Participants are responsible for bringing their own sketching supplies. No last-minute requests for materials will be entertained by the organising committee.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants are required to report at least 2 hours before the competition. Late arrivals will not be allowed to participate, and their participation may be cancelled.',
          'Smoking, carrying e-cigarettes or vaping is not allowed on campus. Participants found violating this rule will be disqualified.',
        ],
      },
    ],
    judging: [
      {
        name: 'Creativity & Originality',
        marks: 30,
        text: 'Uniqueness of ideas and originality in interpreting the given theme or subject.',
      },
      {
        name: 'Neatness & Clarity',
        marks: 25,
        text: 'Clean execution, clarity of lines and overall neatness of the sketch.',
      },
      {
        name: 'Theme Relevance',
        marks: 20,
        text: 'How effectively the sketch represents and connects with the given theme.',
      },
      {
        name: 'Technique and Skills',
        marks: 15,
        text: 'Control over sketching techniques, shading, detailing and line quality.',
      },
      {
        name: 'Composition & Visual Balance',
        marks: 10,
        text: 'Effective arrangement of elements, proportions and balance within the artwork.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹5,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
    ],
    close: 'Bring your ideas to life through lines, shades and imagination. Let every stroke tell your story!',
  },
  'paint-a-pal': {
    fee: '₹499',
    team: 'Two people',
    mode: 'Offline',
    about: [
      'Paint a Pal is an offline duo body-painting competition that transforms the human body into a canvas for artistic expression. Each team consists of two participants: one participant acts as the model or canvas, while the other creates an original body-painting design.',
      'The theme will be announced one week before the event. The competition celebrates creativity, imagination, teamwork and artistic precision, encouraging participants to explore body painting as a unique form of visual art.',
      'Teams will have a maximum of 2.5 hours to complete their designs, within the permitted painting areas and using only cosmetic-grade, skin-safe products.',
    ],
    rounds: [
      {
        title: 'Body Painting',
        text: 'Each team must decide its roles before the round begins, with one participant as the model and the other as the painter. Teams will create an original body-painting design based on the theme announced one week before the event. A maximum of 2.5 hours will be provided for completing the design. Once time is called, the painter must stop, and the model will be presented to the judges for evaluation.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹499 (strictly non-refundable and non-transferable.)',
          'Each team must consist of exactly two participants: one model and one body painter. Their roles must be decided before the competition begins.',
          'The theme will be announced in the event’s WhatsApp group one week prior to the competition and must be strictly followed.',
          'Teams will be given a maximum of 2.5 hours to complete their body-painting designs. Late submissions will not be considered.',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'Participants must bring their own body-painting materials. Only cosmetic-grade, skin-safe face paints and products specifically intended for use on skin are permitted.',
          'Poster colours, acrylic paints, craft paints, markers and all other non-skin-safe materials are strictly prohibited.',
          'Teams must use clean brushes and applicators. Sharing applicators between teams is not allowed.',
          'Participants should check for known allergies or skin sensitivities before the event.',
          'The model must voluntarily consent to being painted and may ask the painter to stop at any time. Painting must not be done over broken, irritated or injured skin.',
          'Painting around the eyes, inside the lips, nostrils and other sensitive areas must be avoided. Contact lenses should not be worn during painting.',
          'Body painting is strictly restricted to the face, neck and arms only. Painting on any other body part will not be permitted or considered for the competition.',
          'Mobile phones, tablets, printed stencils and digital aids must not be used to create or transfer the design during the competition.',
          'All designs must be created during the event. Pre-painted designs, pre-applied makeup or artwork, tracing and ready-made transfers are strictly prohibited.',
          'Both team members must remain present throughout the competition. Only the designated painter may apply the body paint; the model may not assist in painting their own body.',
          'Teams must keep their workstations clean, dispose of used materials responsibly and ensure that the model remains comfortable throughout the process.',
          'Fluids, flames, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may tamper with or damage the venue are strictly prohibited.',
          'Obscenity of any kind is prohibited and will lead to immediate disqualification.',
          'The organising team reserves the right to change or modify the rules and regulations whenever necessary.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'External help in any form is strictly forbidden. Any violation brought to the notice of the coordinators may result in disqualification.',
          'Participants are responsible for bringing their own body-painting materials. The organising committee will not entertain last-minute requests for materials.',
          'Teams must ensure that all materials they bring comply with the skin-safety and hygiene requirements of the competition.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All participants must report at least 2 hours before the competition. Entry after the reporting time will not be allowed, and late participation may be cancelled.',
          'Teams must complete and submit their artwork within the prescribed time limit. Once time is called, the painter must stop working.',
          'Smoking, e-cigarettes and vapes are prohibited on campus. Any team found violating this rule will be disqualified.',
        ],
      },
    ],
    judging: [
      {
        name: 'Creativity & Originality',
        marks: 30,
        text: 'Uniqueness of the concept and originality of the body-painting design.',
      },
      {
        name: 'Theme Relevance & Concept',
        marks: 20,
        text: 'How effectively the concept interprets and represents the given theme.',
      },
      {
        name: 'Technique, Precision & Execution',
        marks: 20,
        text: 'Accuracy of paint application, blending, detailing and overall execution.',
      },
      {
        name: 'Colour Combination & Detailing',
        marks: 15,
        text: 'Effective use of colours, blending and attention to finer details.',
      },
      {
        name: 'Teamwork & Overall Presentation',
        marks: 15,
        text: 'Coordination between the painter and model, along with the overall visual appeal of the final artwork.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹5,000', also: 'certificates' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificates' },
    ],
    close:
      'Turn creativity into art, transform your canvas with colour and let your teamwork bring the theme to life. Your imagination. Your artistry. Your Paint a Pal!',
  },
  cineblitz: {
    fee: '₹249',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'CineBlitz is a high-energy, three-round cinema showdown designed for film buffs, performers and quick thinkers. Participants test their knowledge of cinema through movie-frame identification, dialogue recognition and a rapid-fire guessing challenge.',
      'The competition brings together speed, observation and familiarity with Bollywood and Hollywood films. Each round challenges participants to identify movies, actors and characters using visual frames, audio clues and on-screen hints.',
      'CineBlitz celebrates the excitement of films and entertainment, giving participants an engaging platform to demonstrate their cinematic knowledge, quick thinking and ability to respond under time limits.',
    ],
    rounds: [
      {
        title: 'Guess the Frame (Timestamp Challenge)',
        text: 'Participants select a movie genre or number from a bowl and call out a random timestamp between 05:00 and 01:45:00 to avoid credits. The selected frame is displayed for 30 seconds. A correct identification earns 10 points; if the participant cannot guess, the question passes to the next participant for 5 bonus points. Participants may be eliminated by the end of the round.',
        points: ['10 to 15 participants move to Round 2, depending on the number of registrations.'],
      },
      {
        title: 'Guess the Audio',
        text: 'Selected participants hear only the audio of a movie dialogue and must identify the movie. Participants are ranked according to the speed of their correct guesses.',
        points: ['Each correct answer earns 3 points.', '5 to 8 participants move to Round 3.'],
      },
      {
        title: 'Rapid Fire Round',
        text: 'Finalists are shown hints describing a particular movie, actor or character. The first participant to guess correctly earns the point. The participant with the highest number of points is declared the winner.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹249 (strictly non-refundable and non-transferable.)',
          'Participation is individual, with one participant per entry.',
          'The theme is cinema and movies, covering Bollywood and Hollywood.',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'Participants will be ranked according to the speed and accuracy of their guesses in each round.',
          'Round 1 allows 1 minute per frame/turn, with 30 seconds to identify the displayed frame.',
          'Round 2 allows 1 minute per participant.',
          'Round 3 allows 1–2 minutes per question.',
          'All slotting will be conducted through a lottery system.',
          'Vulgarity, obscenity or any inappropriate behaviour will lead to immediate disqualification.',
          'Cheating in any form will lead to immediate disqualification.',
          'External help from other participants, or the use of devices, digital watches, mobile phones, chits, AI tools or smart glasses, is strictly prohibited. Any participant found using such assistance will be immediately disqualified.',
          'Violation of the rules or failure to follow the prescribed time limits may result in penalties or disqualification.',
          'The organising team reserves the right to change or modify the rules and regulations whenever necessary.',
          'The decision of the organising committee will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'External help in any form, including the use of devices, mobile phones or AI tools, is strictly forbidden. Any such violation brought to the notice of the coordinators will result in disqualification.',
          'Participants must familiarise themselves with the competition format and rules before the event.',
          'Participants must not bring or use any unauthorised material or device to obtain external assistance during the competition.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants must arrive at least 2 hours before the competition. Late entry may result in cancellation of participation.',
          'Participants must follow the instructions of the organising committee and adhere to the time limits for each round.',
          'Smoking, e-cigarettes and vapes are prohibited on campus. Any violation will result in immediate disqualification.',
          'The organising committee’s decisions regarding round progression, scoring and disqualification will be final.',
        ],
      },
    ],
    judging: [
      {
        name: 'Rounds 1 and 2',
        text: 'Objective scoring based on accuracy and speed. Points are awarded for correct guesses within the prescribed time limit, with bonus points for fast answers.',
      },
      { name: 'Round 3', text: '10 points are awarded for each correct rapid-fire guess.' },
    ],
    prizes: [
      { place: 'Winner', prize: '₹5,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
    ],
    close:
      'Test your film knowledge, trust your instincts and be the first to crack every clue. Your movie sense. Your quick thinking. Your CineBlitz!',
  },
  'reel-rush': {
    fee: '₹499',
    team: 'Solo',
    mode: 'Offline creation with online submission',
    about: [
      'Reel Rush is a three-day creative challenge held during Uphoria, inviting students to capture the energy, excitement and spirit of the festival through an original, professionally edited, high-energy short-form reel. Participants explore the Bennett University campus throughout Uphoria (Days 1–3), documenting the festival through their own creative perspective and transforming their footage into an engaging visual story.',
      'The competition celebrates originality, visual storytelling, creative editing and the ability to capture the essence of the festival. All footage used in the reel must be exclusively shot by the participant during the event. The use of external footage, stock clips or previously captured photos and videos is strictly prohibited.',
    ],
    rounds: [
      {
        title: 'On-Campus Creation',
        text: 'Participants must shoot and create their reels across the Bennett University campus during Uphoria (Days 1–3), capturing the spirit, energy and atmosphere of the festival.',
        points: [],
      },
      {
        title: 'Creation and Editing',
        text: 'Participants will capture and edit their reels throughout all three days of Uphoria. Each participant must create one edited reel.',
        points: [],
      },
      {
        title: 'Online Submission',
        text: 'The completed reel must be submitted through the official online submission form or upload folder by 17th February 2027, 11:59 PM.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹499 (strictly non-refundable and non-transferable.)',
          'Participation is individual. Registration is through Unstop (pre-registered).',
          'Participants must be current college students or school students of Classes 11 and 12.',
          'The theme is Uphoria. Participants must create a clear and engaging visual story that captures the spirit, energy and atmosphere of the festival, keeping it suitable for a college audience.',
          'Each participant must submit one edited reel between 90–300 seconds (1.5–5 minutes).',
          'Participants may choose either portrait or landscape orientation based on their creative vision and storytelling approach.',
          'Only original video footage captured by the participant at Bennett University during the fest is allowed. External, stock, copied or previously captured content is strictly prohibited.',
          'Each reel must be submitted in MP4 format, with a 9:16/16:9 aspect ratio and 1080p resolution, through the official online submission link.',
          'AI-generated or AI-altered content is strictly prohibited unless explicitly permitted by the organising team.',
          'Music and other third-party materials used in the reel must be copyright-free, appropriately licensed or used with the necessary permissions. Instagram-licensed audio may be used.',
          'Profanity, obscenity, offensive content, harmful acts or dangerous stunts of any kind are strictly prohibited and will lead to immediate disqualification.',
          'Participants must respect campus property, individual privacy and the wishes of anyone who does not wish to be photographed or filmed. Consent must be obtained before featuring identifiable people.',
          'Participants are responsible for arranging their own shooting equipment, editing devices, storage and power requirements. The organising committee will not provide any last-minute equipment or resources.',
          'Participants must ensure that the final reel meets all technical requirements, including duration, picture quality, audio and file compatibility, before submission.',
          'Late, incomplete or inaccessible submissions will not be considered. All entries must be submitted through the official submission link within the stipulated deadline.',
          'Participants are advised to keep a backup copy of their final submission until the results are announced.',
          'The organising team reserves the right to change or modify the rules and regulations whenever necessary.',
          'The decision of the judges will be final and binding. Judging will be conducted remotely on submitted reels. There will be no in-person judging.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Participants are required to use their own equipment for the event. Any request for equipment will not be entertained.',
          'Participants are required to submit a list of all the equipment that will be used prior to the fest.',
          'Participants must bring a charged phone or camera, sufficient storage, and a power bank or charging cable.',
          'Participants must arrange any editing device or software needed to finish the reel. Shooting and editing equipment will not be supplied.',
          'All participants must strictly abide by the deadline. Last-minute requests for extension will not be entertained by the organising committee.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'All offline participants are required to reach Bennett University 2 hours prior to the reporting time on Uphoria Days 1, 2 and 3. Entry after that will not be allowed and the participation of the individual arriving late will be cancelled.',
          'Participants will shoot and create their reels across the Bennett University campus during Uphoria. The competition window will begin on Day 1 and continue until the end of the festival.',
          'A 15-minute briefing will be conducted before the start of the event.',
          'Smoking or carrying e-cigarettes or vape is not allowed on campus. Any participant found guilty will be disqualified.',
          'Participants must follow campus access rules while filming and obtain consent before featuring identifiable people.',
          'Final reels must be uploaded through the official online submission form or upload folder with sufficient storage and access permissions by 17th February 2027, 11:59 PM.',
        ],
      },
    ],
    judging: [
      { name: 'Concept and Creativity', marks: 20, text: 'How strong and imaginative the idea behind the reel is.' },
      {
        name: 'Editing Quality and Execution',
        marks: 20,
        text: 'Smoothness of cuts, transitions, pacing and audio sync.',
      },
      {
        name: 'Storytelling and Narrative',
        marks: 15,
        text: 'How clearly the reel tells a story from beginning to end.',
      },
      {
        name: 'Cinematography and Visual Appeal',
        marks: 15,
        text: 'Quality of shots, camera angles, lighting and overall look.',
      },
      {
        name: 'Originality and Innovation',
        marks: 10,
        text: 'Use of new ideas, styles or techniques that make the reel stand out.',
      },
      {
        name: 'Adherence to the Event Brief',
        marks: 10,
        text: 'How well the reel follows the theme, duration, format and rules.',
      },
      {
        name: 'Audience Engagement Potential',
        marks: 10,
        text: 'How well the reel holds attention and appeals to viewers.',
      },
    ],
    prizes: [{ place: 'Winner', prize: '₹5,000', also: 'certificate' }],
    close:
      'Capture the spirit of Uphoria, frame the moments that matter and let your creativity tell the story. Your perspective. Your picture. Your perfect moment!',
  },
  'picture-perfect': {
    fee: '₹499',
    team: 'Solo',
    mode: 'Offline photography with online submission',
    about: [
      'Picture Perfect is a photography competition held during Uphoria, inviting students to capture the energy, spirit and memorable moments of the campus cultural fest through their own creative lens. Participants independently explore the campus and photograph its people, performances and atmosphere, interpreting the celebration from their individual perspectives.',
      'With no fixed route or group, every participant has the freedom to discover compelling frames and experiment with composition, lighting, timing and perspective. Using their own cameras or mobile phones, participants must select and submit their best 5–10 photographs, reflecting the diversity and vibrancy of the fest through original visual storytelling.',
      'The competition offers a platform to turn fleeting moments into lasting memories and transform everyday scenes into creative expressions. Observe closely, capture authentically and let your photographs tell the story of Uphoria!',
    ],
    rounds: [
      {
        title: 'Explore and Shoot',
        text: 'Participants independently explore the campus during Uphoria and capture the people, moments and atmosphere of the fest through their own creative perspective.',
        points: [],
      },
      {
        title: 'Submission',
        text: 'Each participant must submit a minimum of 5 and a maximum of 10 photographs by Day 4 at 11:59 PM, one day after the fest ends.',
        points: [],
      },
      {
        title: 'Judging and Results',
        text: 'The judging panel evaluates the submitted photographs. Results will be declared on the ISAC page and WhatsApp group one week after the fest ends.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹499 (strictly non-refundable and non-transferable.)',
          'Participation is individual. Participants must be current college students or school students of Classes 11 and 12.',
          'The theme is the campus cultural fest through the students’ point of view.',
          'Each participant must submit a minimum of 5 and a maximum of 10 photographs.',
          'Photographs must be captured during the fest, beginning at 9:30 AM on Day 1 and continuing through the three days of the event.',
          'All photographs must be submitted by Day 4 at 11:59 PM. Late submissions may be subject to penalties or disqualification.',
          'Photographs and videos must not be staged.',
          'Only basic edits, including cropping, straightening, exposure, contrast, colour correction, sharpening and black-and-white conversion, are permitted.',
          'AI-generated images, composites, or manipulation involving the addition or removal of objects or people are strictly prohibited.',
          'Copied or plagiarised photographs will lead to immediate disqualification.',
          'Obscene, offensive, hateful, defamatory or inappropriate content is strictly prohibited and will lead to immediate disqualification.',
          'Participants must seek permission before photographing identifiable individuals and must respect their privacy and decision if they decline.',
          'Photographs must be submitted in JPEG format at the highest available resolution, without watermarks or borders, along with the original unedited RAW file.',
          'Participants must use their own cameras, phones and other equipment. Requests for additional equipment will not be entertained.',
          'Participants must register individually through Unstop and check in at the university gate with their school or college ID card on Day 1.',
          'All submissions must follow the prescribed format, submission process and deadlines. Any deviation may result in penalties or disqualification.',
          'The organising team reserves the right to modify or change the rules and regulations whenever necessary.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Participants must complete their individual registration through Unstop before the prescribed deadline.',
          'Participants are required to arrange their own cameras, mobile phones and all equipment needed for the competition.',
          'Participants must familiarise themselves with the theme, photography guidelines and online submission requirements before the fest.',
          'All participants must strictly adhere to the announced deadlines. Last-minute requests for extensions will not be entertained by the organising committee.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants must check in at the university gate with their school or college ID card on Day 1.',
          'Shooting will begin at 9:30 AM on Day 1 and continue throughout the three days of the fest.',
          'Participants must independently explore the campus and use their own equipment. No last-minute requests for additional resources will be entertained.',
          'Participants must respect the privacy of individuals and seek permission before taking photographs of identifiable persons.',
          'Green rooms will be provided subject to availability.',
          'Smoking, carrying e-cigarettes or vaping is prohibited on campus. Any violation may lead to disqualification.',
          'Photographs must be uploaded through the prescribed online submission form or drive folder by Day 4 at 11:59 PM.',
          'Results will be announced on the ISAC page and WhatsApp group one week after the fest ends.',
        ],
      },
    ],
    judging: [
      {
        name: 'Composition & Framing',
        marks: 30,
        text: 'How well the subject, angles and background are arranged in the photograph.',
      },
      { name: 'Creativity & Originality', marks: 30, text: 'How fresh and unique the idea and perspective are.' },
      {
        name: 'Storytelling & Emotional Impact',
        marks: 25,
        text: 'How well the photograph captures a moment of the fest and makes the viewer feel it.',
      },
      {
        name: 'Technical Quality',
        marks: 15,
        text: 'Sharpness, lighting, exposure and colour, with only basic editing.',
      },
    ],
    prizes: [{ place: 'Winner', prize: '₹5,000', also: 'certificate' }],
    close:
      'Capture the spirit of Uphoria, frame the moments that matter and let your creativity tell the story. Your perspective. Your picture. Your perfect moment!',
  },
  'uphoria-uncut': {
    fee: '₹399',
    team: 'Solo',
    mode: 'Hybrid',
    about: [
      'Uphoria Uncut is a solo vlogging competition that challenges creators to capture the raw energy, candid moments, and behind-the-scenes pulse of Uphoria 2027 across the Bennett University campus. Filming across Uphoria on Days 1, 2 and 3 of the festival, participants shoot, edit, and craft a compelling 7- 8 minute vlog documenting the spirit of the fest—from flagship stage performances and crowd banter to campus life and spontaneous vox-pops. Blending visual storytelling, crisp editing, and an authentic narrative voice, creators publish their final cut on YouTube or any major social platform and submit both the live link and the video file by midnight of Day 4 for screening and evaluation; the results will be communicated within a week to the participants via e-mail.',
    ],
    rounds: [
      {
        title: 'The Campus Chronicle (Single Submission & Live Screening)',
        text: 'Registered solo creators capture footage across the Bennett University campus across Uphoria on Days 1, 2 and 3. Participants must edit their footage into a single 7 to 8 minute vlog, upload it publicly on YouTube or any major social media platform (Instagram, X, etc.) tagging Castify, Uphoria, and Bennett University, and submit both the published live video link and the raw/final video file via the official Google Form submission portal by midnight of Day 4.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹399 (strictly non-refundable and non-transferable.)',
          'Hybrid mode with On-campus filming across Uphoria on Days 1, 2 and 3, online social media upload & Day 4 midnight- Google Form submission of both link and raw/final file.',
          'Theme is Uphoria 2027 Uncut: Campus Vibes, Behind-the-Scenes & Festival Storytelling',
          'Time Limit will be Minimum Video Duration: 7 minutes (420 seconds) , Maximum Video Duration: 8 minutes (480 seconds)',
          'Participants must be current college students or school students of Classes 11 and 12, carrying a valid school or college ID card. Inter-college participants (students from other colleges attending Uphoria 2027) are allowed.',
          'All footage must be shot exclusively on the Bennett University campus across Uphoria on Days 1, 2 and 3.',
          'The final edited vlog (7–8 minutes) must be uploaded publicly on YouTube or any major social media platform (Instagram, X, etc.) before the Day 4 midnight submission cutoff.',
          'The post caption/description must compulsorily tag the official accounts of Castify (@castify.bu), Uphoria (@uphoriabennett), and Bennett University (@bennettuniv), and participants must submit BOTH their published live video link AND the raw/final video file via the official Google Form by midnight of day 4 for screening and result announcement.',
          'Submitted vlogs must strictly fall between 7 minutes and 8 minutes. Exceeding or falling short of the time limit will result in a penalty or disqualification.',
          'Participants must use royalty-free music, original audio, or properly credited background tracks to avoid copyright strikes on social platforms.',
          'Backdrop Video for performance is not applicable.',
          'Participants must bring and manage their own filming gear (smartphones, DSLRs, mirrorless cameras, gimbals, lavalier mics, and editing laptops).',
          'Smart casuals or comfortable campus attire recommended.',
          'Vulgarity, obscenity, defamation, unauthorized filming in restricted campus zones, or disrespectful behaviour toward fest attendees/staff will lead to immediate disqualification.',
          'Drone filming without prior written security clearance from Bennett University administration is strictly prohibited. No fluid, flame, powders, glitters, sharp objects, or hazardous equipment/stunts that may damage/tamper with the venue are permitted.',
          'Any form of obscenity or offensive content will lead to immediate disqualification.',
          'Use of flames, fluids, powders, glitter, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'Violation of any rules, failure to follow the time limit, submitting pre-shot footage from outside Uphoria 2027, using stock/stolen clips, failing to tag the official handles, or missing the Day 4 midnight submission deadline will result in disqualification.',
          'Participants must follow the time limits and strictly stick to their theme. Participants shall be penalized for not doing so.',
          'Exceeding or failing to meet the time limit will result in a penalty.',
          'Teams must follow the assigned time slots and adhere to all event guidelines.',
          'The organising team will not be responsible for any damage, loss or theft of costumes, props or personal belongings.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'The participants are responsible for their attire, filming equipment, editing setup, and background music. No last-minute requests for requirements will be provided by the organizing committee.',
          'Being an inter-collegiate festival, external help in any form—whether filming, editing, design, or makeup from non-registered individuals/agencies—is strictly forbidden. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants are required to use their own filming props/gear for the event. Any request will not be entertained.',
          'All participants must attend the Day 1 kickoff briefing and report to the screening venue at least 2 hours prior to the competition. Entry post that will not be allowed and the participation of the participant arriving late will be cancelled.',
          'Participants must obtain verbal consent before filming close-up interviews or vox-pops with fellow students, performers, or guests.',
          'Smoking or carrying e-cigarettes or vapes is not allowed on campus; thus all participants should ensure they are not carrying any such substance, and if found guilty, the participant will be immediately disqualified.',
        ],
      },
    ],
    judging: [
      {
        name: 'Storytelling & Narrative Flow',
        marks: 15,
        text: 'Coherent structure, engaging hook, authentic voice/commentary, and ability to capture the true spirit and energy of Uphoria 2027.',
      },
      {
        name: 'Editing, Pacing & Audio Quality',
        marks: 15,
        text: 'Smooth transitions, rhythm, crisp audio levels, background score selection, and effective pacing within the 7–8 minute runtime.',
      },
      {
        name: 'Cinematography & Framing',
        marks: 10,
        text: 'Visual composition, camera stability, creative angles, lighting awareness, and variety of campus/event shots.',
      },
      {
        name: 'Originality & Audience Engagement',
        marks: 10,
        text: 'Creative concept, unique perspective on the fest, spontaneous campus interactions, and overall entertainment value.',
      },
    ],
    prizes: [{ place: 'Winner', prize: '₹5,000', also: 'certificate' }],
    close: 'Don’t just attend the fest; turn every moment into a story worth watching!',
  },
  'tekken-showdown': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    duration: '3 to 5 hours',
    about: [
      'Tekken Showdown, hosted by BU Gamers, is an action-packed fighting game tournament that brings together gaming enthusiasts to battle it out and showcase their skills, reflexes, and strategies. Starting with a knockout qualifier in Tekken 8, the competition progresses to intense Best of 3 semifinals and finals across Tekken 3, Tekken 7, and Tekken 8. Get ready to fight, compete, and claim the title of the ultimate Tekken champion.',
    ],
    rounds: [
      {
        title: 'Knockouts',
        text: 'Each pairing plays one Tekken 8 game; the winner advances and the loser is eliminated. Continue the single-elimination bracket until four players remain.',
        points: [],
      },
      {
        title: 'Semifinals',
        text: 'Best of three games: Tekken 3 first, Tekken 7 second, and Tekken 8 only if the score is 1–1. The first player to win two games advances.',
        points: [],
      },
      {
        title: 'Finals',
        text: 'The finalists follow the same best-of-three cross-version format. The first player to win two games is the champion.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹349 (strictly non-refundable and non-transferable.)',
          'Players use the same approved settings in each version, with controller checks before play. No turbo, macros, unauthorized modifications, intentional pauses or outside coaching during play. A BU Gamers club member resolves controller failures or crashes and confirms the result.',
          'Participants must be current college students or school students of Classes 11 and 12. Each player must represent one school or college only.',
          'Time Limit and Theme: Each participant is allotted 5–7 minutes per match. Players must follow the time limits and strictly stick to the announced game version and format: Tekken 8 single knockout in the qualification round, and Best of 3 (Tekken 3, then Tekken 7, then Tekken 8 if the score is 1–1) in the semifinals and finals. Players shall be penalized for not doing so.',
          'Any kind of fluid, flame, powders, glitter, coloured smoke bombs, heavy or sharp objects or any material that has the possibility of tampering with or damaging the venue, tables or gaming equipment is STRICTLY not allowed.',
          'Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
          'Obscenity of any kind, including in-game chat, voice, or gestures, is not allowed and will result in immediate disqualification.',
          'The final player list, with each player’s name, contact number and gaming ID, must be submitted to the organizing team 7 days prior to the competition. No change in the player list will be entertained after that.',
          'Pre-recorded music, pen drives (.mp3) and backdrop videos are not allowed at this event. Only the organizers’ sound system and visuals will be used.',
          'The same approved settings are used in each game version, with controller checks before play. Turbo, macros, unauthorized modifications, intentional pauses and outside coaching are strictly not allowed. A BU Gamers club member resolves controller failures or crashes and confirms the result.',
          'There will be no outside judges. The result of every match is decided by the head-to-head (vs) outcome in the bracket; the first player to win two games advances. The match result is final and binding.',
          'The organizing team reserves the right to change and modify the rules.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Players are responsible for their registration details and must be present for controller and device checks before play. The organizing committee will entertain no last-minute requests for requirements.',
          'Special accessibility, power or connectivity requirements must be communicated to the organizers in advance by mail.',
          'At an intercollegiate festival, external help or coaching in any form during matches is strictly forbidden. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Players must use only the organizer-approved game settings and controllers throughout the event.',
          'All participants are required to report at least 2 hours prior to the competition. Entry after that will not be allowed, and the participation of the player/team arriving late will be cancelled.',
          'Players must remain in the designated competition area and follow the instructions of the BU Gamers club members.',
          'Smoking or carrying cigarettes, e-cigarettes, vapes, alcohol, drugs or any other banned substance is not allowed on campus. All participants must ensure they are not carrying any such substance; if found guilty, the player/team will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: ['Players must carry a valid school or college ID card and their registration confirmation.'],
      },
    ],
    judging: [
      {
        name: '',
        text: 'There are no outside judges. Results come only from the head-to-head (vs) match outcomes: the first player to win two games advances in the semifinals and finals. BU Gamers club members only verify scores and rule compliance.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹8,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close: 'Got the skills to steal hearts? Prove it in the arena, one fight at a time.',
  },
  'battleground-blitz': {
    fee: '₹349',
    team: '4 members',
    mode: 'Offline',
    duration: '6 hours',
    about: [
      'It’s a BGMI tournament in which people will play classic matches in squads and try to score as many points as possible through kills and placement of the teams. Teams will be going through multiple rounds, and the team that successfully dominates and tops the points table will be declared as the winner of the tournament.',
    ],
    rounds: [
      {
        title: 'Prelims',
        text: 'Registered squads are divided into lobbies of up to 16 teams. Each lobby uses the same announced classic-match settings and number of matches. The top 16 squads on the qualifying leaderboard advance to the final.',
        points: [
          'Maps: Rondo, Erangel and Miramar.',
          'The match schedule and the number of matches will be announced, depending on the number of participating teams.',
        ],
      },
      {
        title: 'Finals',
        text: 'The 16 qualified squads compete in the final lobby. Final-stage standings are based on cumulative placement and finish points; the highest-scoring squad wins.',
        points: [],
      },
      {
        title: 'Scoring and ties',
        text: 'Award one point per in-game finish. Proposed placement points: 1st = 10, 2nd = 6, 3rd = 5, 4th = 4, 5th = 3, 6th = 2, 7th–8th = 1, 9th–16th = 0. Break ties by first-place finishes, total placement points, total finish points, then placement in the latest match.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is ₹349 (strictly non-refundable and non-transferable.)',
          'Team Limit:16 teams per lobby (4 players per team)',
          'Theme is BGMI Classic Squad Tournament',
          'Time Limit will be 40 minutes per match, plus a 20-minute buffer for room creation',
          'Obscenity of any kind, including in-game chat, voice or gestures, will lead to immediate disqualification.',
          'Participants must be current college students or school students of Classes 11 and 12. Each squad (4 players) must consist of players from one school or college only.',
          'Use only approved mobile devices and registered accounts. No cheats, unauthorized emulators, scripts, teaming between squads, stream sniping or account sharing. Room details remain private. BU Gamers club members handle technical interruptions and verify scores.',
          'Each match runs for about 40 minutes, with a 20-minute buffer between matches for room creation and team joining. Squads must join the room within the buffer time, follow the published schedule and strictly stick to the announced match settings. Squads shall be penalized for not doing so.',
          'Any kind of fluid, flame, powders, glitter, coloured smoke bombs, heavy or sharp objects or any material that has the possibility of tampering with or damaging the venue, tables or gaming equipment is STRICTLY not allowed. Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
          'The final squad list, with each player’s name, contact number and in-game ID, must be submitted to the organizing team 7 days prior to the competition. No change in the squad list will be entertained after that.',
          'Pre-recorded music, pen drives (.mp3) and backdrop videos do not apply to this event. Only the organizers’ sound system and visuals will be used.',
          'Only approved mobile devices and registered accounts are permitted. Cheats, unauthorized emulators, scripts, teaming between squads, stream sniping and account sharing are strictly not allowed. Room details remain private. BU Gamers club members handle technical interruptions and verify scores',
          'Teams must follow the assigned time slots and adhere to all event guidelines.',
          'The organising team will not be responsible for any damage or loss of personal belongings.',
          'The organising team reserves the right to modify the rules if required.',
          'There will be no outside judges. The final result is decided only by the points table. The points table is final and binding.',
          'Violation of any rule or failure to follow the time limit will result in penalties or disqualification.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Teams are responsible for their registered accounts, updated game clients, compatible devices and chargers. Device and account checks must be completed before play. No last-minute requests for requirements will be entertained by the organizing committee.',
          'Special accessibility, power or connectivity requirements must be communicated to the organizers in advance by mail.',
          'In this intercollegiate festival, external help or coaching in any form during matches is strictly forbidden. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Players must use their registered accounts and approved mobile devices throughout the event.',
          'All participants are required to report at least 2 hours prior to the competition. Entry after that will not be allowed, and the participation of the player/team arriving late will be cancelled.',
          'Players must remain in the designated competition area and follow the instructions of the BU Gamers club members. Smoking or carrying cigarettes, e-cigarettes, vapes, alcohol, drugs or any other banned substance is not allowed on campus.',
          'All participants must ensure they are not carrying any such substance; if found guilty, the player/team will be immediately disqualified',
        ],
      },
      {
        title: 'What to bring and send',
        items: ['Players must carry a valid school or college ID card and their registration confirmation'],
      },
    ],
    judging: [],
    prizes: [
      { place: 'Winner', prize: '₹8,000', also: 'certificates' },
      { place: '1st Runner Up', prize: '₹5,000', also: 'certificates' },
    ],
    close: 'Got a killer squad? Prove it on the battleground and climb to the top!',
  },
  'fifa-showdown': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    duration: 'About 4 to 5 hours, depending on the number of players',
    about: [
      'FIFA Showdown is a casual yet competitive FIFA gaming tournament where players go head-to-head in 1v1 football matches. Matches will be played in knockout rounds, so every game counts. Players must win their respective knockout matches to progress through the tournament, with the final match determining the ultimate champion.',
    ],
    rounds: [
      {
        title: 'Qualifiers (if required)',
        text: 'If registrations exceed 32 slots, a single-elimination qualifier determines the main bracket.',
        points: [],
      },
      {
        title: 'Round of 32 and Round of 16',
        text: 'Players compete in one 1v1 match per pairing. The winner advances, and the losing player is eliminated.',
        points: [],
      },
      {
        title: 'Quarterfinals and Semifinals',
        text: 'The same single-elimination format continues. Winners progress to the next stage.',
        points: [],
      },
      { title: 'Final', text: 'The last two players compete in one match to determine the champion.', points: [] },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'The registration fee is strictly non-refundable and non-transferable.',
          'Team limit: Knockouts (solo 1v1)',
          'Theme is FIFA 1v1 Football Knockout Tournament matches',
          'The game is EA SPORTS FC 26 (available on Steam). All matches will be played on a PC.',
          'Participants must be current college students or school students of Classes 11 and 12. Each player must represent one school or college only.',
          'Each match is scheduled for 10–12 minutes with a 3–5-minute buffer between matches for controller setup, team selection and lineup settings. Players must follow the time limits and strictly stick to the announced match format and settings. Players shall be penalized for not doing so.',
          'Only BU Gamers club members authorize pauses or restarts; no macros, exploits, outside coaching or controller tampering.',
          'Players use the same approved settings in each version, with controller checks before play. No turbo, macros, unauthorized modifications, intentional pauses or outside coaching during play. A BU Gamers club member resolves controller failures or crashes and confirms the result.',
          'Any kind of fluid, flame, powders, glitters, coloured smoke bombs, heavy or sharp objects or any material that has the possibility of tampering with or damaging the venue, tables or gaming equipment is STRICTLY not allowed. Cigarettes, e-cigarettes, vapes, tobacco, alcohol, drugs and any other intoxicating or banned substance are also STRICTLY not allowed.',
          'Obscenity of any kind, including in-game chat, voice or gestures, is not allowed and will lead to immediate disqualification.',
          'The final player list, with each player’s name, contact number and gaming ID, must be submitted to the organizing team 7 days prior to the competition. No change in the player list will be entertained after that.',
          'Pre-recorded music, pen drives (.mp3) and backdrop videos are not applicable to this event. Only the organizers’ sound system and visuals will be used.',
          'Identical organizer-approved game settings and team-selection rules apply to all matches. A draw is resolved by extra time and, if necessary, penalties. Only BU Gamers club members may authorize pauses or restarts. Macros, exploits, outside coaching and controller tampering are strictly not allowed.',
          'There will be no outside judges. The result of every match is decided by the head-to-head (vs) outcome in the bracket, and the winner advances. The match result is final and binding.',
          'The organizing team reserves the right to change and modify the rules.',
          'Violation of any rule or failure to follow the time limit will result in penalties or disqualification.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Players are responsible for their registration details and must be present for controller and device checks before play. No last-minute requests for requirements will be entertained by the organizing committee.',
          'Special accessibility, power or connectivity requirements must be communicated to the organizers in advance by mail.',
          'Being an intercollegiate festival, external help or coaching in any form during matches is strictly forbidden. If brought to the notice of the coordinators, the participant stands disqualified from the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Players must use only the organizer-approved game settings, team-selection rules and controllers throughout the event.',
          'All participants are required to report at least 2 hours prior to the competition. Entry after that will not be allowed, and the participation of the player/team arriving late will be cancelled.',
          'Players must remain in the designated competition area and follow the instructions of the BU Gamers club members.',
          'Smoking or carrying cigarettes, e-cigarettes, vapes, alcohol, drugs or any other banned substance is not allowed on campus. All participants must ensure they are not carrying any such substance; if found guilty, the player/team will be immediately disqualified.',
        ],
      },
      {
        title: 'What to bring and send',
        items: ['Players must carry a valid school or college ID card and their registration confirmation.'],
      },
    ],
    judging: [
      {
        name: '',
        text: 'There are no outside judges. Results come only from the head-to-head (vs) match outcomes in the bracket. BU Gamers club members only verify scores and rule compliance; draws are resolved by extra time and then penalties.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹7,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹3,000', also: 'certificate' },
    ],
    close: 'Don’t just play the game, own the pitch and make victory your goal!',
  },
  'comedy-clash': {
    fee: '₹349',
    team: 'Solo',
    mode: 'Offline',
    about: [
      'Comedy Clash is an inter-collegiate stand-up comedy competition that provides participants with a platform to showcase their humour, originality and stage presence through individual stand-up comedy performances. The event aims to celebrate comedic talent, encourage creative expression and confidence, and create an entertaining experience for the audience.',
    ],
    rounds: [
      {
        title: 'The set',
        text: 'There will be only one round. Each registered participant will perform a stand-up comedy set of 4–7 minutes. Judges will evaluate all performances, and the winners will be decided based on the individual scores.',
        points: [],
      },
    ],
    rules: [
      {
        title: 'The rules',
        items: [
          'Registration fee is ₹349/- (strictly non-refundable and non-transferable).',
          'Participants can choose any theme, but performances must be appropriate for a university audience.',
          'Each performance must be between 4–7 minutes long.',
          'The event is open to current college students and school students of Classes 11 and 12, with individual participation only.',
          'Backdrop videos are optional and subject to technical availability and prior approval.',
          'Backdrop Video for performance: Optional, subject to technical availability and prior approval.',
          'Participants may arrange their own comedy props, if required. All props must be safe and approved for use at the venue.',
          'Participants are responsible for arranging their own costumes, if required.',
          'Vulgarity, obscenity, or any inappropriate behaviour will lead to immediate disqualification. Participants must ensure that their chosen poem and presentation remain appropriate for the event.',
          'Each registered participant performs an individual stand-up comedy set within the announced time limit',
          'Use of flames, fluids, powders, glitters, coloured smoke bombs, heavy or sharp objects, or any material that may damage the stage is strictly prohibited.',
          'Any material that may damage or tamper with the venue is strictly not allowed.',
          'Violation of any rules or failure to follow the time limit will result in penalties or disqualification.',
          'Participants must follow the allotted time limit. Exceeding the limit may result in a penalty or disqualification.',
          'Each entry must consist of one participant only.',
          'The time limit for each stand-up comedy performance is 4-7 minutes. Exceeding the time limit may result in a penalty.',
          'The organising team will not be responsible for any damage, loss of props or personal belongings.',
          'The organising team reserves the right to modify the rules if required.',
          'The decision of the judges will be final and binding.',
          'Final ranking will be based on the individual scores of all participants.',
        ],
      },
      {
        title: 'Before the fest',
        items: [
          'Participants are responsible for their attire and any optional background audio. No last-minute requests for requirements will be provided by the organising committee.',
          'Participants are required to communicate any specific stage, lighting or approved special-effect requirements in advance in writing. They are also advised to keep a copy of the request to avoid last-minute issues.',
          'As this is an inter-collegiate festival, each participant must perform their own stand-up comedy material. Plagiarism or presenting another comedian’s set as one’s own may lead to disqualification.',
          'Participants must submit any optional audio tracks or approved visual files within the deadline communicated by the organisers. Special technical requirements must be shared in writing in advance. The organising team will communicate reporting times, performance order and venue instructions before the event.',
        ],
      },
      {
        title: 'During the fest',
        items: [
          'Participants who require props for their stand-up comedy set must arrange them personally. Any last-minute request for props will not be entertained.',
          'All participants are required to reach at least 2 hours prior to the competition. Late entry may not be allowed and participation may be cancelled.',
          'Smoking or carrying e-cigarettes or vape is not allowed in the campus thus all the teams should ensure they are not carrying any such substance, if found guilty the team will be immediately disqualified.',
        ],
      },
    ],
    judging: [
      {
        name: 'Comedy Writing and Originality',
        percent: 50,
        text: 'Originality of jokes, writing, comic ideas and material.',
      },
      {
        name: 'Humour and Audience Engagement',
        percent: 15,
        text: 'Effectiveness of punchlines, comic timing and audience response.',
      },
      {
        name: 'Stage Presence and Delivery',
        percent: 15,
        text: 'Confidence, voice modulation, expressions, composure and delivery.',
      },
      {
        name: 'Content and Structure',
        percent: 10,
        text: 'Flow, coherence, setup-punchline structure and overall presentation.',
      },
      {
        name: 'Time Management',
        percent: 10,
        text: 'Adherence to the allotted time and effective delivery of the set.',
      },
    ],
    prizes: [
      { place: 'Winner', prize: '₹5,000', also: 'certificate' },
      { place: '1st Runner Up', prize: '₹2,000', also: 'certificate' },
    ],
    close:
      'Step up to the mic, unleash your humour, own the laughter and leave the audience wanting more. The spotlight is yours. Make every punchline count!',
  },
};
