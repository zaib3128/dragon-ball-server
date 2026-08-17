// Coordinates are % of image width/height (top-left origin), matched
// against client/src/assets/DBZ.webp (1785x1261px). Negative y values are
// valid — they sit in the padded blank margin above the image (see
// FIT_BOUNDS / MAX_PAN_BOUNDS in JourneyMap.jsx), used only for the three
// off-map planets below so they stay clearly separated from the artwork.

const locations = [
  { id: 'kami_lookout', label: "Kami's Lookout", x: 21.0, y: 16.3 },
  { id: 'cell_games', label: "Cell's Game", x: 46.5, y: 20.6 },
  { id: 'west_city', label: 'West City (Capsule Corp)', x: 37.5, y: 38.1 },
  { id: 'kame_house', label: 'Kame House', x: 86.3, y: 61.5 },
  { id: 'world_tournament', label: 'World Martial Arts Tournament', x: 58.3, y: 86.4 },
  { id: 'yahhoy', label: 'Yahhoy', x: 16.2, y: 34.1 },
  { id: 'korin_tower', label: 'Korin Tower', x: 19.3, y: 31.7 },
  { id: 'red_ribbon_hq', label: 'Red Ribbon Army Headquarters', x: 18.2, y: 50.4 },
  { id: 'babidi_spaceship', label: "Babidi's Spaceship", x: 24.4, y: 61.5 },
  { id: 'dr_gero_lab', label: "Dr. Gero's Laboratory", x: 66.7, y: 14.7 },
  { id: 'muscle_tower', label: 'Muscle Tower', x: 82.8, y: 11.9 },
  { id: 'pilaf_castle', label: 'Pilaf Castle', x: 58.3, y: 45.2 },
  { id: 'central_city', label: 'Central City', x: 55.5, y: 30.7 },
  { id: 'goku_house', label: "Goku's House", x: 76.1, y: 50.0 },
  { id: 'raditz_landing', label: "Raditz's Landing", x: 72.4, y: 36.5 },
  { id: 'battle_vegeta', label: 'Battle with Vegeta', x: 46.2, y: 48.4 },
  { id: 'king_kai_planet', label: "King Kai's Planet", x: 94.7, y: 92.3 },
  { id: 'namek_spaceship', label: "Nameless Namek's Spaceship", x: 30.3, y: 13.9 },
  { id: 'frieza_landing', label: "Frieza's Landing", x: 38.0, y: 26.0 },
  { id: 'fortuneteller_baba', label: "Fortuneteller Baba's Palace", x: 18.5, y: 68.6 },
  { id: 'majin_buu_house', label: "Majin Buu's House", x: 26.6, y: 28.9 },

  // Off-Earth planets — placed in the blank margin strip above the map
  // artwork itself, not just an open sky pocket within it. This keeps them
  // fully clear of every Earth-side marker and label, evenly spaced left
  // to right.
  { id: 'planet_namek', label: 'Planet Namek', x: 18.0, y: -4.36 },
  { id: 'yardrat', label: 'Planet Yardrat', x: 50.0, y: -4.36 },
  { id: 'supreme_kai_world', label: "Supreme Kai's World", x: 82.0, y: -4.36 },
];

// Each journey is an ordered walk through the locations above.
// "blurb" is the story beat shown in the popup for that stop.
const journeys = {
  'dragon-ball': {
    label: 'Dragon Ball',
    color: '#F59E0B',
    stops: [
      { id: 'goku_house', blurb: "Goku grows up alone on Mount Paozu after Grandpa Gohan's death. Bulma finds him while hunting for the Dragon Balls." },
      { id: 'pilaf_castle', blurb: 'Emperor Pilaf gathers the Dragon Balls and summons Shenron — Goku transforms into a Great Ape and levels the castle by accident.' },
      { id: 'kame_house', blurb: 'Goku and Krillin become Master Roshi\u2019s students and learn the Kamehameha.' },
      { id: 'world_tournament', blurb: 'At the 21st Tournament, Goku loses the final to Jackie Chun — secretly Master Roshi in disguise.' },
      { id: 'muscle_tower', blurb: 'Searching for the Dragon Balls alone, Goku infiltrates Muscle Tower and takes down the Red Ribbon Army\u2019s forces.' },
      { id: 'korin_tower', blurb: 'Goku climbs Korin Tower and drinks the Ultra Divine Water to grow stronger.' },
      { id: 'red_ribbon_hq', blurb: 'Goku defeats Mercenary Tao and single-handedly wipes out Red Ribbon Army headquarters.' },
      { id: 'fortuneteller_baba', blurb: "Needing the last Dragon Ball, Goku fights through Baba's five warriors — and faces a masked fighter who turns out to be Grandpa Gohan." },
      { id: 'world_tournament', blurb: 'At the 22nd Tournament, Goku loses the final to Tien Shinhan.' },
      { id: 'yahhoy', blurb: 'After Krillin is murdered, Goku drinks the Sacred Water and kills King Piccolo — who reincarnates as Piccolo Jr.' },
      { id: 'kami_lookout', blurb: 'Goku meets Kami and trains under Mr. Popo, learning to control his emotions and growing significantly stronger.' },
      { id: 'world_tournament', blurb: 'At the 23rd Tournament, Goku defeats Piccolo Jr. and spares him with a Senzu Bean — ending the original Dragon Ball series.' },
    ],
  },

  'saiyan-saga': {
    label: 'Saiyan Saga',
    color: '#2563EB',
    stops: [
      { id: 'raditz_landing', blurb: "Now an adult with a son, Gohan, Goku is confronted by his long-lost brother Raditz — who reveals Goku is a Saiyan. Goku sacrifices himself alongside Piccolo to defeat him." },
      { id: 'king_kai_planet', blurb: "In the afterlife, Goku trains under King Kai — learning the Kaio-ken and the Spirit Bomb — to prepare for the Saiyans still to come." },
      { id: 'battle_vegeta', blurb: "Revived by the Dragon Balls, Goku returns just in time to face Nappa and Vegeta. He defeats Nappa, battles Vegeta to a standstill, and lets him escape to heal." },
      { id: 'namek_spaceship', blurb: "With the Z Fighters dead or scattered, Goku recovers from his injuries and travels to planet Namek by spaceship, training under 100x Earth's gravity along the way." },
      { id: 'planet_namek', blurb: "On Namek, Goku fights through the Ginyu Force and Captain Ginyu before finally facing Frieza — transforming into a Super Saiyan for the first time and defeating him as the planet explodes." },
      { id: 'yardrat', blurb: "Escaping Namek's destruction, Goku's ship crash-lands on planet Yardrat, where its people heal him and teach him Instant Transmission before he returns home to Earth." },
    ],
  },

  'cell-saga': {
    label: 'Cell Saga',
    color: '#7C3AED',
    stops: [
      { id: 'frieza_landing', blurb: "Frieza — rebuilt as a cyborg — and his father King Cold arrive on Earth seeking revenge. A mysterious warrior steps off a time machine and cuts them both down in an instant." },
      { id: 'west_city', blurb: "That warrior reveals himself to the Z Fighters. This is Future Trunks — he's here to warn them of the Androids still to come." },
      { id: 'dr_gero_lab', blurb: "Dr. Gero's creations awaken. Goku fights Android 19 but his heart virus nearly kills him mid-battle; Vegeta becomes a Super Saiyan defeating Android 19 in his place — setting the stage for an even greater threat: Cell." },
      { id: 'kami_lookout', blurb: "Goku and Gohan train inside the Hyperbolic Time Chamber to prepare for Cell — Gohan pushes all the way to Super Saiyan 2." },
      { id: 'cell_games', blurb: "Cell hosts his own tournament. Gohan finishes what Goku started, and Goku sacrifices himself using Instant Transmission to save the Earth from Cell's self-destruction." },
    ],
  },

  'buu-saga': {
    label: 'Buu Saga',
    color: '#DB2777',
    stops: [
      { id: 'world_tournament', blurb: "At the 25th Tournament, Goku returns to Earth for a single day — and Supreme Kai asks the Z Fighters for help stopping the wizard Babidi from resurrecting Majin Buu." },
      { id: 'babidi_spaceship', blurb: "Babidi's ship arrives and the seal on Majin Buu breaks. Vegeta sacrifices himself as a Super Saiyan trying to stop him, and Goku faces the fat, chaotic Buu as a Super Saiyan 3." },
      { id: 'majin_buu_house', blurb: "Having befriended Mr. Satan, Fat Buu's rage finally boils over and he splits into Good Buu and Evil Buu. Evil Buu turns around and eats Good Buu whole — becoming the far more dangerous Super Buu." },
      { id: 'kami_lookout', blurb: "Super Buu descends on Kami's Lookout and kills almost everyone gathered there. He then hunts down and absorbs Gotenks, then Piccolo, then Gohan — becoming his most powerful form yet." },
      { id: 'supreme_kai_world', blurb: "Goku and Vegeta fuse into Vegito and overwhelm the fully-absorbed Super Buu — then let themselves be absorbed on purpose, sneaking inside to rescue everyone trapped within him and foiling his plan to destroy Earth." },
      { id: 'supreme_kai_world', blurb: "Emptied out, Buu collapses back into Kid Buu — his oldest, purest form — who succeeds where Super Buu failed and blows up the Earth for real. With everyone already evacuated to the Sacred World of the Kais, Goku finishes him with a Spirit Bomb powered by the whole universe." },
      { id: 'world_tournament', blurb: "Ten years later, Goku meets Uub — the reincarnation of Kid Buu — at the World Tournament, and leaves to train him. This is where Dragon Ball Z ends." },
    ],
  },
};

module.exports = { locations, journeys };