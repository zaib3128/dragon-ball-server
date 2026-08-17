// data/series.js

const series = [
  {
    id: 'db',
    volume: '01',
    title: 'Dragon Ball',
    years: '1986–1989',
    startYear: '1986',
    episodes: '153 episodes',
    color: '#F59E0B',
    tag: null,
    image: '/posters/dragon-ball.jpg',
    watchLink: 'https://9anime.tech/watch/dragon-ball-79706',
    description:
      'Kid Goku meets Bulma and sets off hunting for the seven Dragon Balls. Lighthearted and goofy — the foundation everything else builds on.',
  },

  {
    id: 'dbz',
    volume: '02',
    title: 'Dragon Ball Z',
    years: '1989–1996',
    startYear: '1989',
    episodes: '291 episodes',
    color: '#2563EB',
    tag: 'OPTIONAL — WATCH KAI INSTEAD',
    image: '/posters/dragon-ball-z.jpg',
    watchLink: 'https://9anime.tech/watch/dragon-ball-z-79702',
    description:
      "Goku grows up, discovers he's an alien, and the stakes go galactic. This is the version most people picture when they hear \"Dragon Ball.\"",
    inset:
      'Short on time? Dragon Ball Z Kai (2009–2015, 167 episodes) retells the same story with the padding trimmed out. Same plot, tighter pace — no need to watch both.',
    muteInRecommended: true,
  },

  {
    id: 'kai',
    volume: '02B',
    title: 'Dragon Ball Z Kai',
    years: '2009–2015',
    startYear: '2009',
    episodes: '167 episodes',
    color: '#7C3AED',
    tag: 'OPTIONAL — TIGHTER PACING',
    image: '/posters/dragon-ball-z-kai.jpg',
    watchLink: 'https://9anime.tech/watch/dragon-ball-kai-79722',
    description:
      'A streamlined retelling of Dragon Ball Z with much of the original series padding removed. Watch this instead of the original Z if you want a faster route through the story.',
    muteInRecommended: false,
  },

  {
    id: 'gt',
    volume: '03',
    title: 'Dragon Ball GT',
    years: '1996–1997',
    startYear: '1996',
    episodes: '64 episodes',
    color: '#9CA3AF',
    tag: 'NON-CANON — SKIPPABLE',
    image: '/posters/dragon-ball-gt.jpg',
    watchLink: 'https://9anime.tech/watch/dragon-ball-gt-79719',
    description:
      "Made without Toriyama's involvement and later written out of canon once Super arrived. Turns the cast back into kids and introduces Super Saiyan 4.",
    muteInRecommended: true,
  },

  {
    id: 'super',
    volume: '04',
    title: 'Dragon Ball Super',
    years: '2015–2018',
    startYear: '2015',
    episodes: '131 episodes',
    color: '#059669',
    tag: null,
    image: '/posters/dragon-ball-super.jpg',
    watchLink: 'https://9anime.tech/watch/dragon-ball-super-79698',
    description:
      'The official continuation, overseen by Toriyama himself. Gods of Destruction, Universe Survival, Ultra Instinct — the modern story picks up here.',
    films: [
      {
        title: 'Battle of Gods',
        year: '2013',
        note: 'Introduces Beerus & Super Saiyan God',
        watchLink: '',
      },
      {
        title: "Resurrection 'F'",
        year: '2015',
        note: 'Frieza returns as Golden Frieza',
        watchLink: '',
      },
      {
        title: 'Broly',
        year: '2018',
        note: "Broly's canon origin, rewritten",
        watchLink: 'https://9anime.tech/watch/dragon-ball-super-broly-79724',
      },
      {
        title: 'Super Hero',
        year: '2022',
        note: 'Gohan & Piccolo take the spotlight',
        watchLink: 'https://9anime.tech/watch/dragon-ball-super-super-hero-79721',
      },
    ],
  },

  {
    id: 'daima',
    volume: '05',
    title: 'Dragon Ball Daima',
    years: '2024–2025',
    startYear: '2024',
    episodes: '20 episodes',
    color: '#DB2777',
    tag: null,
    image: '/posters/dragon-ball-daima.webp',
    watchLink: 'https://9anime.tech/watch/dragon-ball-daima-81881',
    description:
      "A shrunk-down side story slotting in after Buu's defeat and before Super — one of Toriyama's final contributions before his passing in 2024.",
  },
];

module.exports = series;