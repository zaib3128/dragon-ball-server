const charactersData = [
  {
    id: 'goku',
    name: 'Goku',
    kanji: '悟空',
    subtitle: 'THE BOY RAISED ON MOUNT PAOZU',
    race: 'SAIYAN',
    affiliation: 'Z Fighters',
    debut: 'Emperor Pilaf Saga',
    signature: 'Kamehameha',
    action: 'KAMEHAMEHA',
    description: 'The Boy Raised on Mount Paozu',
    story: [
      'Found as an infant in the mountains by an old martial artist, he grows up wild, hungry and endlessly curious about people stronger than himself.',
      'A search for seven scattered wish-granting orbs turns into a lifelong education: tournaments, monastic training under increasingly strange masters, and losses that hurt enough to change him.',
      'Learning that his gentle upbringing overwrote a warrior race\'s conditioning reframes everything — he keeps the fighting instinct and throws away the conquest.',
      'His defining trait is not raw strength but appetite for growth: he would rather face an opponent at full power and risk everything than win cheaply.'
    ],
    appearsIn: ['PILAF', 'RED RIBBON', 'PICCOLO JR.', 'SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 98, speed: 95, technique: 88, spirit: 100 },
    nextId: 'vegeta',
    nextName: 'VEGETA'
  },
  {
    id: 'vegeta',
    name: 'Vegeta',
    kanji: 'ベジータ',
    subtitle: 'PRINCE OF A VANISHED KINGDOM',
    race: 'SAIYAN',
    affiliation: 'Z Fighters / Royal Family',
    debut: 'Saiyan Saga',
    signature: 'Galick Gun',
    action: 'GALICK GUN',
    description: 'Prince of a Vanished Kingdom',
    story: [
      'Heir to a throne that was erased before he could sit on it. Driven by pride, trauma, and an endless rivalry with a low-class Saiyan who surpassed him.',
      'Arriving on Earth as a cold-blooded conqueror, his initial defeat shatters his worldview and starts a decade-long arc toward redemption.',
      'Over time, he transitions from a ruthless galactic mercenary to a devoted father and Earth\'s secondary guardian, while never relinquishing his fierce warrior pride.'
    ],
    appearsIn: ['SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 96, speed: 94, technique: 96, spirit: 92 },
    nextId: 'piccolo',
    nextName: 'PICCOLO'
  },
  {
    id: 'piccolo',
    name: 'Piccolo',
    kanji: 'ピッコロ',
    subtitle: "THE DEMON KING'S REINCARNATION",
    race: 'NAMEKIAN',
    affiliation: 'Z Fighters',
    debut: 'Piccolo Jr. Saga',
    signature: 'Special Beam Cannon',
    action: 'SPECIAL BEAM CANNON',
    description: "The Demon King's Reincarnation",
    story: [
      'Born from the dying breath of a conqueror, he was created for a singular purpose: to kill Goku and claim dominion over Earth.',
      'His bond with a young Gohan in the wilderness softened his demon heart, turning a bitter rivalry into an unwavering loyalty.',
      'Fusing with Kami and Nail, he evolved from a solitary demon into the wisest tactician of the Z Fighters.'
    ],
    appearsIn: ['PICCOLO JR.', 'SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 85, speed: 82, technique: 98, spirit: 95 },
    nextId: 'gohan',
    nextName: 'GOHAN'
  },
  {
    id: 'gohan',
    name: 'Gohan',
    kanji: '悟飯',
    subtitle: 'THE SCHOLAR WHO COULD END WORLDS',
    race: 'HALF-SAIYAN',
    affiliation: 'Z Fighters',
    debut: 'Saiyan Saga',
    signature: 'Masenko',
    action: 'MASENKO',
    description: 'The Scholar Who Could End Worlds',
    story: [
      'A bookish four-year-old thrust into cosmic warfare. Unlike his father, he despises fighting and only takes up arms when pushed to the absolute brink.',
      'Possesses a deep, dormant well of rage that, when tapped, unleashes a power that eclipses even the most seasoned warriors in the universe.',
      'Struggles constantly to balance his mother\u2019s dream of him becoming a great scholar with his duty to protect the planet.'
    ],
    appearsIn: ['SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 99, speed: 90, technique: 85, spirit: 80 },
    nextId: 'frieza',
    nextName: 'FRIEZA'
  },
  {
    id: 'frieza',
    name: 'Frieza',
    kanji: 'フリーザ',
    subtitle: 'EMPEROR OF THE COLD EMPIRE',
    race: 'FROST DEMON',
    affiliation: 'Frieza Force',
    debut: 'Namek Saga',
    signature: 'Death Beam',
    action: 'DEATH BEAM',
    description: 'Emperor of the Cold Empire',
    story: [
      'A galactic landlord who buys, purges, and sells inhabited worlds. He is polite in tone, wildly arrogant, and casually genocidal.',
      'Destroyed Planet Vegeta out of a paranoid fear of the Super Saiyan legend, inadvertently creating the very enemy that would bring about his downfall.',
      'Refuses to accept defeat, resulting in a persistent cycle of resurrection, revenge, and humiliation.'
    ],
    appearsIn: ['NAMEK', 'ANDROID', 'BUU'],
    stats: { power: 95, speed: 93, technique: 90, spirit: 60 },
    nextId: 'cell',
    nextName: 'CELL'
  },
  {
    id: 'cell',
    name: 'Cell',
    kanji: 'セル',
    subtitle: 'THE PERFECT COMPOSITE',
    race: 'BIO-ANDROID',
    affiliation: 'Red Ribbon Army',
    debut: 'Android Saga',
    signature: 'Solar Kamehameha',
    action: 'SOLAR KAMEHAMEHA',
    description: 'The Perfect Composite',
    story: [
      'The ultimate creation of Dr. Gero, bred from the genetic material of the universe\u2019s greatest fighters, designed solely to achieve perfection.',
      'A predatory insectoid who traveled back in time to absorb Androids 17 and 18, evolving from a monstrous stalker into a sophisticated, egotistical martial artist.',
      'Hosted the Cell Games not out of a desire for conquest, but to test his flawless new body against the greatest challenges Earth had to offer.'
    ],
    appearsIn: ['ANDROID', 'CELL'],
    stats: { power: 92, speed: 90, technique: 100, spirit: 85 },
    nextId: 'majin-buu',
    nextName: 'MAJIN BUU'
  },
  {
    id: 'majin-buu',
    name: 'Majin Buu',
    kanji: '魔人ブウ',
    subtitle: 'THE ANCIENT APPETITE',
    race: 'MAGICAL LIFEFORM',
    affiliation: 'None',
    debut: 'Majin Buu Saga',
    signature: 'Candy Beam',
    action: 'CANDY BEAM',
    description: 'The Ancient Appetite',
    story: [
      'An ancient entity of destruction awakened by the wizard Babidi. His innocent, childlike demeanor masks a terrifying and chaotic capacity for violence.',
      'Operates completely on whim and appetite, turning populations into chocolate and leveling cities because he finds it amusing.',
      'Eventually fragments into multiple entities, shedding his pure evil side and leaving behind a good-hearted, food-obsessed companion.'
    ],
    appearsIn: ['BUU'],
    stats: { power: 97, speed: 85, technique: 75, spirit: 90 },
    nextId: 'trunks',
    nextName: 'TRUNKS'
  },
  {
    id: 'trunks',
    name: 'Trunks',
    kanji: 'トランクス',
    subtitle: 'THE BOY FROM A RUINED TIMELINE',
    race: 'HALF-SAIYAN',
    affiliation: 'Z Fighters',
    debut: 'Android Saga',
    signature: 'Burning Attack',
    action: 'BURNING ATTACK',
    description: 'The Boy From a Ruined Timeline',
    story: [
      'Raised in an apocalyptic future where the Androids wiped out the Z Fighters. He travels to the past with a time machine and a sword, desperate to rewrite history.',
      'Polite, serious, and severely traumatized, he contrasts sharply with the arrogance typical of pure-blooded Saiyans.',
      'His intervention creates multiple timelines, but ultimately allows him to return home strong enough to save his own world.'
    ],
    appearsIn: ['ANDROID', 'CELL'],
    stats: { power: 88, speed: 92, technique: 85, spirit: 95 },
    nextId: 'bulma',
    nextName: 'BULMA'
  },
  {
    id: 'bulma',
    name: 'Bulma',
    kanji: 'ブルマ',
    subtitle: 'THE ENGINEER WHO STARTED IT ALL',
    race: 'HUMAN',
    affiliation: 'Capsule Corporation',
    debut: 'Emperor Pilaf Saga',
    signature: 'Dragon Radar',
    action: 'DRAGON RADAR',
    description: 'The Engineer Who Started It All',
    story: [
      'A brilliant teenage heiress who invented a radar to track down mythical wish-granting orbs, setting the entire Dragon Ball saga in motion.',
      'Despite having no combat power, her scientific genius has repeatedly saved the universe\u2014from building time machines to reverse-engineering alien technology.',
      'Fearless and fiercely temperamental, she is one of the few beings in the universe willing to slap a God of Destruction.'
    ],
    appearsIn: ['PILAF', 'RED RIBBON', 'PICCOLO JR.', 'SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 5, speed: 20, technique: 100, spirit: 90 },
    nextId: 'krillin',
    nextName: 'KRILLIN'
  },
  {
    id: 'krillin',
    name: 'Krillin',
    kanji: 'クリリン',
    subtitle: 'STRONGEST HUMAN ALIVE',
    race: 'HUMAN',
    affiliation: 'Z Fighters',
    debut: 'Tournament Saga',
    signature: 'Destructo Disc',
    action: 'DESTRUCTO DISC',
    description: 'Strongest Human Alive',
    story: [
      'Starting as a monk and Goku\u2019s fiercely competitive childhood rival, he quickly grew into his most trusted and loyal best friend.',
      'Consistently outmatched by alien warlords and genetic monsters, yet he bravely stands on the front lines of every cosmic battle.',
      'His resourcefulness and creation of the Destructo Disc prove that sheer technique can threaten beings far above his weight class.'
    ],
    appearsIn: ['PILAF', 'RED RIBBON', 'PICCOLO JR.', 'SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 65, speed: 70, technique: 90, spirit: 95 },
    nextId: 'chi-chi',
    nextName: 'CHI-CHI'
  },
  {
    id: 'chi-chi',
    name: 'Chi-Chi',
    kanji: 'チチ',
    subtitle: 'THE OX PRINCESS',
    race: 'HUMAN',
    affiliation: 'Ox-King Family',
    debut: 'Emperor Pilaf Saga',
    signature: 'Ox-Style Martial Arts',
    action: 'OX-STYLE MARTIAL ARTS',
    description: 'The Ox Princess',
    story: [
      'Daughter of the fearsome Ox-King, she grew up as a fierce martial artist before marrying Goku and settling down on Mount Paozu.',
      'A strict, overbearing, and deeply loving mother who wants nothing more than for her sons to get an education and live normal lives.',
      'Possesses a fiery temper that terrifies even the strongest warriors in the universe.'
    ],
    appearsIn: ['PILAF', 'RED RIBBON', 'PICCOLO JR.', 'SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 30, speed: 40, technique: 60, spirit: 99 },
    nextId: 'master-roshi',
    nextName: 'MASTER ROSHI'
  },
  {
    id: 'master-roshi',
    name: 'Master Roshi',
    kanji: '亀仙人',
    subtitle: 'THE TURTLE HERMIT',
    race: 'HUMAN',
    affiliation: 'Turtle School',
    debut: 'Emperor Pilaf Saga',
    signature: 'Original Kamehameha',
    action: 'ORIGINAL KAMEHAMEHA',
    description: 'The Turtle Hermit',
    story: [
      'An ancient martial arts master hiding behind the facade of a perverted old man living on a secluded island.',
      'Creator of the legendary Kamehameha wave and the foundational teacher who instilled the principles of self-improvement in Goku and Krillin.',
      'Though surpassed in power by his students early on, his deep well of wisdom and combat experience remain invaluable.'
    ],
    appearsIn: ['PILAF', 'RED RIBBON', 'PICCOLO JR.', 'SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 50, speed: 60, technique: 99, spirit: 85 },
    nextId: 'tien',
    nextName: 'TIEN SHINHAN'
  },
  {
    id: 'tien',
    name: 'Tien Shinhan',
    kanji: '天津飯',
    subtitle: 'THE THREE-EYED ASCETIC',
    race: 'HUMAN',
    affiliation: 'Crane School (Formerly)',
    debut: 'Tien Shinhan Saga',
    signature: 'Tri-Beam',
    action: 'TRI-BEAM',
    description: 'The Three-Eyed Ascetic',
    story: [
      'A former assassin trained by the ruthless Crane Hermit, whose worldview was shattered by Goku\u2019s pure love for martial arts.',
      'Devotes his entire life to grueling, monastic physical training, completely isolating himself from society to hone his craft.',
      'Willing to burn his own life force away using the devastating Tri-Beam to hold back enemies exponentially stronger than himself.'
    ],
    appearsIn: ['PICCOLO JR.', 'SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 75, speed: 75, technique: 95, spirit: 100 },
    nextId: 'yamcha',
    nextName: 'YAMCHA'
  },
  {
    id: 'yamcha',
    name: 'Yamcha',
    kanji: 'ヤムチャ',
    subtitle: 'THE DESERT BANDIT',
    race: 'HUMAN',
    affiliation: 'Z Fighters',
    debut: 'Emperor Pilaf Saga',
    signature: 'Wolf Fang Fist',
    action: 'WOLF FANG FIST',
    description: 'The Desert Bandit',
    story: [
      'Started as a desert outlaw terrified of women, eventually becoming one of Earth\u2019s premier martial artists (and a professional baseball player).',
      'Though outpaced by the cosmic power scaling, he possesses unique and highly creative techniques like the controllable Spirit Ball.',
      'Often serving as the tragic measure of a new villain\u2019s strength, his bravery in showing up to unwinnable fights shouldn\u2019t be overlooked.'
    ],
    appearsIn: ['PILAF', 'RED RIBBON', 'PICCOLO JR.', 'SAIYAN', 'NAMEK', 'ANDROID', 'CELL', 'BUU'],
    stats: { power: 60, speed: 65, technique: 80, spirit: 75 },
    nextId: 'android-18',
    nextName: 'ANDROID 18'
  },
  {
    id: 'android-18',
    name: 'Android 18',
    kanji: '人造人間18号',
    subtitle: 'INFINITE ENERGY',
    race: 'MODIFIED HUMAN',
    affiliation: 'Z Fighters',
    debut: 'Android Saga',
    signature: 'Power Blitz',
    action: 'POWER BLITZ',
    description: 'Infinite Energy',
    story: [
      'Kidnapped and modified at a cellular level by Dr. Gero, she was given an infinite energy reactor and a mandate to kill Goku.',
      'Cold, pragmatic, and financially motivated, she eventually defies her programming and integrates into human society.',
      'Settles down to marry Krillin and raise a daughter, seamlessly blending the life of a ruthless brawler with that of a dedicated mother.'
    ],
    appearsIn: ['ANDROID', 'CELL', 'BUU'],
    stats: { power: 85, speed: 90, technique: 80, spirit: 70 },
    nextId: 'android-17',
    nextName: 'ANDROID 17'
  },
  {
    id: 'android-17',
    name: 'Android 17',
    kanji: '人造人間17号',
    subtitle: 'THE REBEL CYBORG',
    race: 'MODIFIED HUMAN',
    affiliation: 'Z Fighters',
    debut: 'Android Saga',
    signature: 'Super Electric Strike',
    action: 'POWER BLITZ',
    description: 'The Ultimate Warrior',
    story: [
      'Kidnapped alongside his twin sister by Dr. Gero, he was transformed into a cyborg with an infinite energy generator.',
      'Rebellious and arrogant, his primary goal upon waking was killing Goku, treating the mission more like a casual road trip game.',
      'Following his resurrection, he matures into a dedicated park ranger, protecting wildlife from poachers and eventually becoming vital to the universe\'s survival.'
    ],
    appearsIn: ['ANDROID', 'CELL', 'BUU'],
    stats: { power: 86, speed: 92, technique: 82, spirit: 75 },
    nextId: 'android-16',
    nextName: 'ANDROID 16'
  },
  {
    id: 'android-16',
    name: 'ANDROID 16',
    kanji: '人造人間16号',
    subtitle: 'THE GENTLE GIANT',
    race: 'ANDROID',
    affiliation: 'Red Ribbon Army',
    debut: 'Android Saga',
    signature: "Hell's Flash",
    action: "HELL'S FLASH",
    description: 'The Ultimate Warrior',
    story: [
      'A purely mechanical construct modeled after Dr. Gero\'s deceased son, built exclusively for the destruction of Goku.',
      'Despite his intimidating physical size and grim prime directive, he possesses a deeply peaceful soul and a quiet love for nature and birds.',
      'His tragic destruction at the hands of Cell served as the emotional catalyst that pushed Gohan to awaken his Super Saiyan 2 power.'
    ],
    appearsIn: ['ANDROID', 'CELL'],
    stats: { power: 89, speed: 80, technique: 85, spirit: 90 },
    nextId: 'beerus',
    nextName: 'BEERUS'
  },
  {
    id: 'beerus',
    name: 'Beerus',
    kanji: 'ビルス',
    subtitle: 'GOD OF DESTRUCTION',
    race: 'DIVINE BEING',
    affiliation: 'Universe 7 Gods',
    debut: 'God of Destruction Saga',
    signature: 'Hakai',
    action: 'HAKAI',
    description: 'God of Destruction',
    story: [
      'A feline deity whose cosmic role is to destroy planets to maintain balance in Universe 7. Prone to deep slumbers and explosive tantrums.',
      'Travels to Earth seeking a prophecy, only to be bribed into sparing the planet by its vast culinary offerings.',
      'Serves as a moving goalpost for Goku and Vegeta, offering a terrifying glimpse into a realm of power they have yet to comprehend.'
    ],
    appearsIn: ['BATTLE OF GODS'],
    stats: { power: 100, speed: 100, technique: 100, spirit: 60 },
    nextId: 'whis',
    nextName: 'WHIS'
  },
  {
    id: 'whis',
    name: 'Whis',
    kanji: 'ウイス',
    subtitle: 'THE ANGEL ATTENDANT',
    race: 'ANGEL',
    affiliation: 'Universe 7 Gods',
    debut: 'God of Destruction Saga',
    signature: 'Temporal Rewind',
    action: 'TEMPORAL REWIND',
    description: 'The Angel Attendant',
    story: [
      'The guide and martial arts teacher to the God of Destruction, possessing power that completely eclipses even Beerus.',
      'Eternally composed, polite, and deeply amused by the eccentricities of mortals, particularly when they offer him delicious food.',
      'Operates strictly on angelic neutrality, though he occasionally bends the rules to rewind time when his students make catastrophic errors.'
    ],
    appearsIn: ['BATTLE OF GODS'],
    stats: { power: 100, speed: 100, technique: 100, spirit: 100 },
    nextId: 'goten',
    nextName: 'GOTEN'
  },
  {
    id: 'goten',
    name: 'Goten',
    kanji: '悟天',
    subtitle: 'THE CHEERFUL COPY',
    race: 'HALF-SAIYAN',
    affiliation: 'Z Fighters',
    debut: 'Majin Buu Saga',
    signature: 'Fusion Dance',
    action: 'FUSION DANCE',
    description: 'The Cheerful Copy',
    story: [
      'Goku\u2019s second son, born shortly after the Cell Games. He grew up without his father, sharing his exact physical appearance and innocent demeanor.',
      'Achieved the legendary Super Saiyan transformation at a bafflingly young age with virtually no rigorous training.',
      'Treats saving the world more like a playground game, especially when fighting alongside his best friend, Trunks.'
    ],
    appearsIn: ['BUU'],
    stats: { power: 75, speed: 75, technique: 60, spirit: 80 },
    nextId: 'kid-trunks',
    nextName: 'KID TRUNKS'
  },
  {
    id: 'kid-trunks',
    name: 'Kid Trunks',
    kanji: 'トランクス',
    subtitle: "THE PRINCE'S HEIR",
    race: 'HALF-SAIYAN',
    affiliation: 'Capsule Corporation',
    debut: 'Android Saga',
    signature: 'Double Buster',
    action: 'DOUBLE BUSTER',
    description: "The Prince's Heir",
    story: [
      'Growing up in a timeline of peace and extreme wealth, this version of Trunks is arrogant, spoiled, and fiercely competitive.',
      'Inherited his father Vegeta\u2019s immense pride and combat instincts, easily achieving Super Saiyan as an eight-year-old.',
      'When forced to fuse with Goten, his cockiness often overrides their combat potential, leading to comedic but dangerous blunders.'
    ],
    appearsIn: ['ANDROID', 'CELL', 'BUU'],
    stats: { power: 76, speed: 76, technique: 65, spirit: 80 },
    nextId: 'raditz',
    nextName: 'RADITZ'
  },
  {
    id: 'raditz',
    name: 'Raditz',
    kanji: 'ラディッツ',
    subtitle: 'THE BROTHER WHO CAME FIRST',
    race: 'SAIYAN',
    affiliation: 'Frieza Force',
    debut: 'Saiyan Saga',
    signature: 'Double Sunday',
    action: 'DOUBLE SUNDAY',
    description: 'The Brother Who Came First',
    story: [
      'Goku\u2019s biological older brother, who arrived on Earth to forcibly recruit him into the remnants of the Saiyan army.',
      'His arrival shattered the illusion of Goku\u2019s terrestrial origins, introducing the existence of aliens and power levels to the story.',
      'A cowardly and cruel warrior who ultimately forced Goku to sacrifice his own life just to stop him.'
    ],
    appearsIn: ['SAIYAN'],
    stats: { power: 45, speed: 45, technique: 50, spirit: 30 },
    nextId: 'goku',
    nextName: 'GOKU'
  }
];

module.exports = charactersData;