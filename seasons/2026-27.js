/* ============ 2026-27 SEASON ============
   Change only the words between the 'quote marks'. */
SEASONS['2026-27'] = {
  label: '2026–27',
  team: '12U',
  scheduleTitle: 'OT 12 O Leslee - 2026-27',

  // Clips. Paste a YouTube link between the marks after video.
  moments: [
    { tab: 'Playing with Passion', title: 'Players Playing with Passion',
      about: 'Little clips from practice and tournaments of our girls giving it everything.',
      clips: [
        { name: 'Player name', what: 'The big play goes here', video: '' },
        { name: 'Player name', what: 'The big play goes here', video: '' },
        { name: 'Player name', what: 'The big play goes here', video: '' }
      ] },
    { tab: 'G.O.A.T. in the Making', title: 'G.O.A.T. in the Making',
      about: 'Greatest Of All Time, one highlight at a time.',
      clips: [
        { name: 'Player name', what: 'Her best moment goes here', video: '' },
        { name: 'Player name', what: 'Her best moment goes here', video: '' },
        { name: 'Player name', what: 'Her best moment goes here', video: '' }
      ] },
    { tab: 'G.A.P. - Greatness at Practice', title: 'G.A.P. - Greatness at Practice',
      about: 'The girls who bring greatness when nobody is keeping score.',
      clips: [
        { name: 'Player name', what: 'What she did at practice goes here', video: '' },
        { name: 'Player name', what: 'What she did at practice goes here', video: '' },
        { name: 'Player name', what: 'What she did at practice goes here', video: '' }
      ] }
  ],

  // Queens of the Month. Two girls a month, first names only. The month changes by itself.
  // Add each month when it starts, not early: this file is public.
  //   queens: { '2027-01': [{ name: 'Name', photo: 'photos/name.jpg', why: 'Why she was picked.' }, { ... }] }
  queens: {},

  // Shown near the top of the page. For a photo, put the file name between the marks, like 'photos/week1.jpg'.
  spotlight: {
    player: { week: 'DATE TBA', num: '#00', name: 'Player name', photo: '', why: 'What she did well this week, and the extra effort she put in, will go here.' },
    shoutouts: [
      { award: 'Extra effort award', name: 'Player name', photo: '', why: 'Who went above and beyond this week, and how.' },
      { award: 'Team-first award', name: 'Player name', photo: '', why: 'Who lifted up her teammates this week.' },
      { award: 'Loudest teammate', name: 'Player name', photo: '', why: 'Who cheered the hardest for her team this week.' },
      { award: "Coach's pick", name: 'Player name', photo: '', why: 'Something Coach Leslee loved seeing this week.' }
    ],
    // First names only, by month. Never add dates or ages: the site is public.
    birthdays: { January: [], February: [], March: [], April: [], May: [], June: [], July: [], August: [], September: [], October: [], November: [], December: [] }
  },


  // From the Sidelines. Newest week first. Put each point in 'quotes' with a comma between them.
  updates: [
    { week: 'This week',
      accomplished: ['Coming soon'],
      workingOn: ['Coming soon'],
      homework: ['Coming soon'],
      motivation: 'Coming soon',
      funny: 'Coming soon',
      note: '' }
  ],

  gallery: [
    { video: true, title: 'Game video' },
    { video: false, title: 'Team photo' },
    { video: true, title: 'Tournament video' },
    { video: false, title: 'Practice photo' },
    { video: false, title: 'Team photo' },
    { video: true, title: 'Game video' }
  ],

  // Answers go on the back of each card. note is for her Player of the Week highlight. First names only.
  players: [
    { num: '#11', name: 'Name coming soon', pos: 'Libero', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#27', name: 'Name coming soon', pos: 'Defensive Specialist', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#7', name: 'Name coming soon', pos: 'Outside Hitter', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#29', name: 'Name coming soon', pos: 'Setter', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#8', name: 'Name coming soon', pos: 'Opposite Hitter', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#25', name: 'Name coming soon', pos: 'Libero', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#23', name: 'Name coming soon', pos: 'Outside Hitter', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#3', name: 'Name coming soon', pos: 'Middle Blocker', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#9', name: 'Name coming soon', pos: 'Middle Blocker', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#14', name: 'Name coming soon', pos: 'Defensive Specialist', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#4', name: 'Name coming soon', pos: 'Setter', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' },
    { num: '#13', name: 'Name coming soon', pos: 'Opposite Hitter', note: '',
      dessert: '', talent: '', song: '', neverWithout: '', birdOrOwl: '', gameDaySong: '' }
  ],

  // start and end run the countdown. Leave them out until the dates are set.
  // If a date changes, its file in the calendar folder must be updated too.
  // Game Day Essentials: what to pack for every tournament.
  packing: ['Jersey', 'Spandex', 'Knee pads', 'Court shoes', 'Water bottle', 'Snacks'],

  // Game times: add days to a tournament, like this. ref: true means we are reffing. court can be left out.
  //   days: [{ date: '2027-01-16', day: 'Saturday, Jan 16', games: [
  //     { time: '10:00 AM', opp: 'Team name', court: 'Court 4' },
  //     { time: '11:00 AM', ref: true } ] }]
  // Game day info: any of these can be left out.
  //   info: { arrive: '8:30 AM', uniform: 'Navy jersey', alsoBring: 'A chair', venue: 'Venue name' }
  tournaments: [
    { dates: 'Dec 12', start: '2026-12-12', end: '2026-12-12', name: 'OT Power League', place: 'Tampa, FL' },
    { dates: 'Jan 16–18', start: '2027-01-16', end: '2027-01-18', name: '2027 MLK Volleyball Summit – AAU Grand Prix', place: 'Miami Beach, FL' },
    { dates: 'Feb 6–7', start: '2027-02-06', end: '2027-02-07', name: 'Daytona Beach 100', place: 'Daytona Beach, FL' },
    { dates: 'Feb 19–21', start: '2027-02-19', end: '2027-02-21', name: 'Nike Boston GJNQ Weekend 1', place: 'Boston, MA' },
    { dates: 'Mar 13–14', start: '2027-03-13', end: '2027-03-14', name: 'AAU Volleyball Classic', place: 'Orlando, FL' },
    { dates: 'Mar 26–28', start: '2027-03-26', end: '2027-03-28', name: 'Asics Florida Volleyball Challenge', place: 'Orlando, FL' },
    { dates: 'Apr 2–4', start: '2027-04-02', end: '2027-04-04', name: 'Northeast GJNQ (NEQ) Weekend 3', place: 'Philadelphia, PA' },
    { dates: 'May 29–31', start: '2027-05-29', end: '2027-05-31', name: 'LOVB The Grand Championship', place: 'Orlando, FL' },
    { dates: 'Jun 13–19', start: '2027-06-13', end: '2027-06-19', name: 'AAU Volleyball National Championship', place: 'Orlando, FL' },
    { dates: 'Jun 18–21', start: '2027-06-18', end: '2027-06-21', name: 'USAV Girls Junior National Championship* (if qualified)', place: 'Chicago, IL' }
  ]
};
