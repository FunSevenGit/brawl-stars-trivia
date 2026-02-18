// =========================================
// BRAWL STARS TRIVIA - QUESTION BANK
// Organized: 10 per category, 10 Master Quiz exclusives, Bonus practice
// =========================================

const CATEGORIES = [
    { id: 'master', name: 'Master Quiz', icon: '👑', color: '#ffd700', description: 'The ultimate challenge!', hasLeaderboard: true },
    { id: 'abilities', name: 'Brawler Abilities', icon: '🎯', color: '#2dd4ff', description: 'Star Powers, Gadgets & Supers', hasLeaderboard: true },
    { id: 'modes', name: 'Game Modes & Maps', icon: '🗺️', color: '#34d399', description: 'Rules, maps & objectives', hasLeaderboard: true },
    { id: 'stats', name: 'Stats & Numbers', icon: '🧠', color: '#a855f7', description: 'Damage, HP & mechanics', hasLeaderboard: true },
    { id: 'lore', name: 'Lore & History', icon: '📖', color: '#ff6bcb', description: 'Backstories & game history', hasLeaderboard: true },
    { id: 'meta', name: 'Meta & Strategy', icon: '🏆', color: '#ff8c00', description: 'Comps, counters & tactics', hasLeaderboard: true },
    { id: 'updates', name: 'Updates & New Content', icon: '🎮', color: '#ef4444', description: 'Seasons, patches & new brawlers', hasLeaderboard: true },
    { id: 'bonus', name: 'Bonus Practice', icon: '🎁', color: '#64748b', description: 'Extra questions for practice', hasLeaderboard: false }
];

// =========================================
// MASTER QUIZ — 10 exclusive cross-category questions
// =========================================
const MASTER_QUESTIONS = [
    {
        category: 'master',
        difficulty: 'legendary',
        question: "Kaze is notable for being the first brawler with what unique feature?",
        options: [
            "Two completely different kits (Geisha and Ninja)",
            "The ability to fly permanently",
            "Three Supers",
            "No main attack"
        ],
        correct: 0,
        explanation: "Kaze is the first Ultra Legendary with TWO distinct kits — Geisha form and Ninja form — each with different attacks, supers, and playstyles!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "What special interaction happens when Janet uses her Super to fly over bushes?",
        options: [
            "She becomes invisible in the bush",
            "She reveals all enemies in bushes below her",
            "She gains a speed boost over bushes",
            "She can see enemies in bushes below but she is also visible to everyone during flight"
        ],
        correct: 3,
        explanation: "Janet can spot enemies hiding in bushes while flying, but the trade-off is she's fully visible to everyone on the map during flight!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "What is the name of the in-game park/corporation at the center of Brawl Stars' deeper lore?",
        options: [
            "Starr Corp",
            "Retropolis Industries",
            "Brawl Industries",
            "Starr Park"
        ],
        correct: 3,
        explanation: "Starr Park is the mysterious theme park/corporation at the center of Brawl Stars' deeper lore. Many brawlers have connections to it!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "What is Frank's real-world connection to the Brawl Stars development team?",
        options: [
            "He's a DJ who made the soundtrack",
            "He's the security guard of Starr Park",
            "He's named after Frank Keienburg, the lead game designer",
            "He's a chef in the game's storyline"
        ],
        correct: 2,
        explanation: "Frank is actually named after Frank Keienburg, the lead game designer of Brawl Stars at Supercell!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "Shelly's Super at close range has a famous mechanic — what is it?",
        options: [
            "It stuns all enemies for 3 seconds",
            "It destroys all walls on the map",
            "It charges enough for another Super immediately (Super chaining)",
            "It heals Shelly to full HP"
        ],
        correct: 2,
        explanation: "Shelly's Super at close range charges enough for another Super — this infamous 'Super chain' melts anything in her path!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "What is a 'pinch' strategy in competitive 3v3 Brawl Stars?",
        options: [
            "When your entire team pushes one lane together",
            "When two teammates attack from different angles to trap an enemy",
            "When you retreat to your spawn",
            "When you sacrifice a player to gain map control"
        ],
        correct: 1,
        explanation: "A pinch is when two teammates pressure an opponent from two different angles simultaneously, making it very hard for them to dodge both attacks!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "Carl's Star Power 'Power Throw' increases his projectile speed by what percentage?",
        options: [
            "8%",
            "13%",
            "11%",
            "15%"
        ],
        correct: 2,
        explanation: "Power Throw increases Carl's boomerang projectile speed by 11%, which also means it returns faster, effectively increasing his attack rate!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "Which game mode features a robot that walks toward the enemy team's goal?",
        options: [
            "Siege",
            "Robo Rumble",
            "Super City Rampage",
            "Boss Fight"
        ],
        correct: 0,
        explanation: "In Siege, teams collect bolts to build a robot (siege bot) that marches toward the enemy base. The team that deals more base damage wins!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "Which brawler's main attack can hit enemies behind walls WITHOUT being a thrower?",
        options: [
            "Mr. P (with bouncing suitcase)",
            "Penny",
            "Colt",
            "Brock"
        ],
        correct: 0,
        explanation: "Mr. P's suitcase bounces when it hits the ground, allowing it to reach enemies hiding behind walls — a unique non-thrower mechanic!"
    },
    {
        category: 'master',
        difficulty: 'legendary',
        question: "What milestone was Brawl Stars approaching for its brawler count in early 2026?",
        options: [
            "50th brawler",
            "75th brawler",
            "100th brawler",
            "150th brawler"
        ],
        correct: 2,
        explanation: "Brawl Stars was set to release its 100th brawler as a celebration milestone — an Ultra Legendary to mark the occasion!"
    }
];

// =========================================
// BRAWLER ABILITIES — 10 questions
// =========================================
const ABILITIES_QUESTIONS = [
    {
        category: 'abilities',
        difficulty: 'hard',
        question: "What does Mortis's Star Power 'Coiled Snake' do?",
        options: [
            "Gives him a longer dash after a brief charge-up",
            "Heals him for every brawler hit",
            "Makes his Super charge faster",
            "Increases his movement speed permanently"
        ],
        correct: 0,
        explanation: "Coiled Snake gives Mortis a dash bar that charges up over time. When full, his next dash covers significantly more distance — perfect for assassinations!"
    },
    {
        category: 'abilities',
        difficulty: 'hard',
        question: "Which brawler's Super creates a barrier made of plants?",
        options: [
            "Rosa",
            "Sprout",
            "Bea",
            "Spike"
        ],
        correct: 1,
        explanation: "Sprout's Super throws a seed bomb that creates a wall of hedge plants, blocking enemy movement and projectiles!"
    },
    {
        category: 'abilities',
        difficulty: 'expert',
        question: "What is the effect of Poco's Star Power 'Screeching Solo'?",
        options: [
            "His Super heals allies for more HP",
            "His Super also deals damage to enemies",
            "His attack slows enemies",
            "His attack charges allies' Supers"
        ],
        correct: 1,
        explanation: "Screeching Solo makes Poco's healing Super also deal damage to enemies it passes through — a dual-purpose wave!"
    },
    {
        category: 'abilities',
        difficulty: 'hard',
        question: "What does El Primo's Gadget 'Suplex Supplement' do to an enemy?",
        options: [
            "Stuns them for 2 seconds",
            "Grabs and throws them behind El Primo",
            "Deals double damage on next attack",
            "Pulls an enemy towards him"
        ],
        correct: 1,
        explanation: "Suplex Supplement lets El Primo grab the closest enemy and slam them behind him — great for displacing enemies into your team!"
    },
    {
        category: 'abilities',
        difficulty: 'expert',
        question: "What does Tara's Star Power 'Black Portal' do when her Super is used?",
        options: [
            "Spawns a shadow clone that fights for her",
            "Heals all allies caught in the area",
            "Makes enemies take more damage",
            "Creates a speed boost zone"
        ],
        correct: 0,
        explanation: "Black Portal spawns a shadow version of Tara from the remains of her Super's gravity hole that attacks nearby enemies!"
    },
    {
        category: 'abilities',
        difficulty: 'expert',
        question: "What is special about Byron's attack mechanics?",
        options: [
            "His shots ricochet off walls",
            "His attacks heal allies AND damage enemies",
            "His attack has infinite range",
            "His attack speed increases over time"
        ],
        correct: 1,
        explanation: "Byron is unique because the exact same attack heals allies on hit but poisons enemies — it's all about who you're aiming at!"
    },
    {
        category: 'abilities',
        difficulty: 'hard',
        question: "What does Spike's Star Power 'Curveball' do?",
        options: [
            "Increases Super healing area",
            "Makes his attack's spike projectiles curve in a circle pattern",
            "His attack slows enemies",
            "Increases his movement speed"
        ],
        correct: 1,
        explanation: "Curveball makes the secondary spikes from Spike's main attack travel in a curved pattern, covering a much wider area!"
    },
    {
        category: 'abilities',
        difficulty: 'expert',
        question: "What does Amber's main attack mechanic look like?",
        options: [
            "She throws fire bottles",
            "She shoots a continuous stream of fire",
            "She launches fire rings",
            "She drops fire mines"
        ],
        correct: 1,
        explanation: "Amber is the only brawler with a continuous fire stream attack — she has no ammo slots and instead uses a fuel gauge!"
    },
    {
        category: 'abilities',
        difficulty: 'expert',
        question: "What does Surge's Super do?",
        options: [
            "Throws an energy drink that powers up allies",
            "Upgrades Surge to the next stage, enhancing his attacks",
            "Creates a shield that absorbs damage",
            "Teleports Surge to a target location"
        ],
        correct: 1,
        explanation: "Surge's Super upgrades him through stages, each adding new capabilities to his main attack like split projectiles, longer range, and more!"
    },
    {
        category: 'abilities',
        difficulty: 'hard',
        question: "How does Piper's attack damage work?",
        options: [
            "It's always the same damage",
            "More damage at longer range, less at close range",
            "More damage at close range",
            "Random damage each shot"
        ],
        correct: 1,
        explanation: "Piper deals MORE damage the farther her bullet travels — she's the ultimate sniper! At close range, her shots do minimal damage."
    }
];

// =========================================
// GAME MODES & MAPS — 10 questions
// =========================================
const MODES_QUESTIONS = [
    {
        category: 'modes',
        difficulty: 'hard',
        question: "How many gems does a team need to collect in Gem Grab to start the countdown?",
        options: [
            "8",
            "10",
            "12",
            "7"
        ],
        correct: 1,
        explanation: "A team needs to hold 10 gems to start a 15-second countdown. If they lose enough gems to drop below 10, the countdown stops!"
    },
    {
        category: 'modes',
        difficulty: 'hard',
        question: "In Heist, what is the objective?",
        options: [
            "Steal gems from the enemy base",
            "Destroy the enemy team's safe",
            "Capture and hold zones",
            "Score goals with a ball"
        ],
        correct: 1,
        explanation: "In Heist, each team has a safe. The goal is to destroy the enemy's safe while protecting your own!"
    },
    {
        category: 'modes',
        difficulty: 'expert',
        question: "In Knockout, how many rounds do you need to win to take the match?",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correct: 1,
        explanation: "Knockout is a best-of-5 format where you need to win 3 rounds. Each round, eliminated brawlers don't respawn until the next round!"
    },
    {
        category: 'modes',
        difficulty: 'expert',
        question: "In Brawl Ball, what happens to the ball when a player uses their Super?",
        options: [
            "The ball disappears temporarily",
            "The ball is kicked forward automatically",
            "The player drops the ball",
            "Nothing special happens"
        ],
        correct: 2,
        explanation: "When a brawler carrying the ball uses their Super, they automatically drop the ball — a common tactical consideration!"
    },
    {
        category: 'modes',
        difficulty: 'hard',
        question: "How many control zones are there in Hot Zone?",
        options: [
            "Always 1",
            "Always 2",
            "Always 3",
            "It varies by map — 1 or 2"
        ],
        correct: 3,
        explanation: "Hot Zone maps feature either 1 or 2 control zones depending on the specific map layout!"
    },
    {
        category: 'modes',
        difficulty: 'expert',
        question: "What is unique about the Bounty game mode's scoring system?",
        options: [
            "Higher-bounty players give more stars when eliminated",
            "Stars are collected from the ground",
            "The team with the most kills wins regardless of timing",
            "Only Supers count for scoring"
        ],
        correct: 0,
        explanation: "In Bounty, each kill increases a brawler's bounty (stars on their head). Defeating a high-bounty player earns your team more stars!"
    },
    {
        category: 'modes',
        difficulty: 'hard',
        question: "In Brawl Ball, how many goals does a team need to score to win?",
        options: [
            "1",
            "2",
            "3",
            "It depends on the map"
        ],
        correct: 1,
        explanation: "A team needs to score 2 goals to win in Brawl Ball. If time runs out with a 1-1 tie, the game goes into overtime!"
    },
    {
        category: 'modes',
        difficulty: 'hard',
        question: "What is the maximum number of players in a Solo Showdown match?",
        options: [
            "8",
            "10",
            "12",
            "6"
        ],
        correct: 1,
        explanation: "Solo Showdown features 10 players all fighting to be the last one standing!"
    },
    {
        category: 'modes',
        difficulty: 'expert',
        question: "In Duo Showdown, what happens when your partner is eliminated?",
        options: [
            "You automatically lose",
            "They spectate until you win or lose",
            "They respawn after a countdown if you survive",
            "You inherit their Power Cubes"
        ],
        correct: 2,
        explanation: "In Duo Showdown, your eliminated teammate will respawn near you after a countdown, as long as you survive!"
    },
    {
        category: 'modes',
        difficulty: 'expert',
        question: "What is the objective in Payload?",
        options: [
            "Push the cart to the enemy base",
            "Collect payload drops from defeated enemies",
            "Defend a stationary base",
            "Escort a robot to the objective"
        ],
        correct: 0,
        explanation: "Payload is an asymmetric mode where one team pushes a cart toward the enemy base while the other team tries to stop them!"
    }
];

// =========================================
// STATS & NUMBERS — 10 questions
// =========================================
const STATS_QUESTIONS = [
    {
        category: 'stats',
        difficulty: 'expert',
        question: "How many health points does a brawler gain from collecting a single Power Cube in Showdown?",
        options: [
            "200 HP",
            "400 HP",
            "500 HP",
            "600 HP"
        ],
        correct: 1,
        explanation: "Each Power Cube grants 400 bonus HP and a 10% damage boost, making early cube collection very impactful!"
    },
    {
        category: 'stats',
        difficulty: 'legendary',
        question: "What is the maximum power level a brawler can reach?",
        options: [
            "9",
            "10",
            "11",
            "12"
        ],
        correct: 2,
        explanation: "Brawlers max out at Power Level 11. Level 10 unlocks Gadgets and Star Powers, while Level 11 unlocks the Hypercharge!"
    },
    {
        category: 'stats',
        difficulty: 'hard',
        question: "At what Power Level does a brawler unlock their Star Power?",
        options: [
            "7",
            "8",
            "9",
            "10"
        ],
        correct: 2,
        explanation: "Star Powers unlock at Power Level 9, giving brawlers a significant passive ability boost!"
    },
    {
        category: 'stats',
        difficulty: 'expert',
        question: "At what Power Level does a brawler unlock their Gadget?",
        options: [
            "5",
            "6",
            "7",
            "8"
        ],
        correct: 2,
        explanation: "Gadgets are unlocked at Power Level 7, providing brawlers with an activated special ability!"
    },
    {
        category: 'stats',
        difficulty: 'hard',
        question: "How many uses does a Gadget have per match?",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correct: 1,
        explanation: "Most Gadgets can be used 3 times per match, so it's important to use them at the right moments!"
    },
    {
        category: 'stats',
        difficulty: 'expert',
        question: "What is the countdown timer duration in Gem Grab after a team collects 10 gems?",
        options: [
            "10 seconds",
            "15 seconds",
            "20 seconds",
            "30 seconds"
        ],
        correct: 1,
        explanation: "The countdown lasts 15 intense seconds. Hold onto those 10 gems and survive to win!"
    },
    {
        category: 'stats',
        difficulty: 'hard',
        question: "How many Star Powers can each brawler have equipped at once?",
        options: [
            "1",
            "2",
            "3",
            "It depends on the brawler"
        ],
        correct: 0,
        explanation: "Each brawler has 2 Star Powers available but can only equip 1 at a time — choose wisely for each game mode!"
    },
    {
        category: 'stats',
        difficulty: 'legendary',
        question: "What is the base movement speed category called for the fastest brawlers?",
        options: [
            "Fast",
            "Very Fast",
            "Swift",
            "Blazing"
        ],
        correct: 1,
        explanation: "Brawl Stars has movement speed tiers: Slow, Normal, Fast, and Very Fast. Brawlers like Crow and Leon are Very Fast!"
    },
    {
        category: 'stats',
        difficulty: 'hard',
        question: "How many ammo slots do most brawlers have?",
        options: [
            "2",
            "3",
            "4",
            "It varies greatly"
        ],
        correct: 1,
        explanation: "Most brawlers have 3 ammo slots that automatically reload over time. Amber is a notable exception with her fuel gauge!"
    },
    {
        category: 'stats',
        difficulty: 'expert',
        question: "How long does a Showdown match last at maximum (before the storm fully closes)?",
        options: [
            "About 2 minutes",
            "About 3.5 minutes",
            "About 5 minutes",
            "About 7 minutes"
        ],
        correct: 1,
        explanation: "Showdown matches last about 3.5 minutes maximum before the poison storm fully closes in, forcing the final fight!"
    }
];

// =========================================
// LORE & HISTORY — 10 questions
// =========================================
const LORE_QUESTIONS = [
    {
        category: 'lore',
        difficulty: 'hard',
        question: "What is the familial relationship between Mortis and Emz?",
        options: [
            "Father and daughter",
            "Uncle and niece",
            "Siblings",
            "Grandfather and granddaughter"
        ],
        correct: 1,
        explanation: "Mortis is Emz's uncle! Emz is a mummy-themed social media influencer with a famous vampire uncle!"
    },
    {
        category: 'lore',
        difficulty: 'expert',
        question: "What was Brawl Stars originally called during its early development?",
        options: [
            "Star Brawlers",
            "Project Laser",
            "Super Brawl",
            "Battle Stars"
        ],
        correct: 1,
        explanation: "Brawl Stars was internally known as 'Project Laser' during its early development at Supercell!"
    },
    {
        category: 'lore',
        difficulty: 'hard',
        question: "Which brawler is known to have a pet canary used to detect toxic gas in mines?",
        options: [
            "Carl",
            "Dynamike",
            "Jacky",
            "Pam"
        ],
        correct: 1,
        explanation: "Dynamike carries a canary, a nod to the real mining tradition of using canaries to detect dangerous gases underground!"
    },
    {
        category: 'lore',
        difficulty: 'expert',
        question: "What year did Brawl Stars officially launch globally?",
        options: [
            "2017",
            "2018",
            "2019",
            "2020"
        ],
        correct: 1,
        explanation: "Brawl Stars launched globally on December 12, 2018, after about a year and a half of beta testing!"
    },
    {
        category: 'lore',
        difficulty: 'hard',
        question: "Which company developed Brawl Stars?",
        options: [
            "Epic Games",
            "Supercell",
            "Riot Games",
            "Tencent directly"
        ],
        correct: 1,
        explanation: "Supercell, the Finnish game studio famous for Clash of Clans and Clash Royale, created Brawl Stars!"
    },
    {
        category: 'lore',
        difficulty: 'expert',
        question: "Pam and Jessie share what family relationship?",
        options: [
            "Sisters",
            "Mother and daughter",
            "Aunt and niece",
            "Grandmother and granddaughter"
        ],
        correct: 1,
        explanation: "Pam is Jessie's mom! They're both engineers/inventors who use turret-based mechanics in their kits!"
    },
    {
        category: 'lore',
        difficulty: 'hard',
        question: "Nita and Leon are related. What is their relationship?",
        options: [
            "Cousins",
            "Brother and sister (siblings)",
            "Best friends, not related",
            "Father and daughter"
        ],
        correct: 1,
        explanation: "Nita and Leon are siblings! Nita summons a bear while her brother Leon turns invisible — quite different powers!"
    },
    {
        category: 'lore',
        difficulty: 'hard',
        question: "Where is the Retropolis trio's environment set?",
        options: [
            "A futuristic space station",
            "A 1950s-themed greaser city",
            "An ancient Egyptian tomb",
            "An underwater kingdom"
        ],
        correct: 1,
        explanation: "Retropolis is a 1950s greaser-themed city environment home to brawlers like Bull, Crow, and Bibi!"
    },
    {
        category: 'lore',
        difficulty: 'expert',
        question: "Rico and Piper have what kind of relationship in Brawl Stars lore?",
        options: [
            "Enemies",
            "A romantic relationship",
            "Business partners",
            "Siblings"
        ],
        correct: 1,
        explanation: "Rico and Piper are a couple in Brawl Stars lore! The robotic sharpshooter and the elegant sniper found love!"
    },
    {
        category: 'lore',
        difficulty: 'hard',
        question: "Colt and Shelly are from which in-game environment?",
        options: [
            "Retropolis",
            "The Town / Starr Town",
            "Wild West",
            "Biodome"
        ],
        correct: 1,
        explanation: "Colt and Shelly represent the 'Town' environment — they're among the first brawlers players encounter!"
    }
];

// =========================================
// META & STRATEGY — 10 questions
// =========================================
const META_QUESTIONS = [
    {
        category: 'meta',
        difficulty: 'hard',
        question: "What type of brawler role is best for carrying the ball in Brawl Ball?",
        options: [
            "Sharpshooters",
            "Tanks and Assassins",
            "Supports",
            "Throwers"
        ],
        correct: 1,
        explanation: "Tanks (like Bull, El Primo) and assassins are best for ball carrying because they can absorb damage and dash through enemies!"
    },
    {
        category: 'meta',
        difficulty: 'expert',
        question: "What is 'teaming' in Solo Showdown?",
        options: [
            "When a team works well together",
            "When solo players spin to signal an informal truce/alliance",
            "When you play with bots",
            "When you pick the same brawler as someone else"
        ],
        correct: 1,
        explanation: "Teaming is when solo players spin to show they won't attack each other temporarily. It's controversial but common at high trophies!"
    },
    {
        category: 'meta',
        difficulty: 'hard',
        question: "Which brawler class is generally best for controlling the gem mine area in Gem Grab?",
        options: [
            "Assassins",
            "Tanks",
            "Controllers and Supports",
            "Sharpshooters"
        ],
        correct: 2,
        explanation: "Controllers (like Gale, Emz) and Supports (like Poco) are ideal for gem carrying because they can hold the middle area while assisting teammates!"
    },
    {
        category: 'meta',
        difficulty: 'expert',
        question: "In competitive play, what does 'lane' refer to?",
        options: [
            "A special game mode",
            "The left, mid, or right zone each player controls in 3v3",
            "A type of attack pattern",
            "A progression path for upgrading"
        ],
        correct: 1,
        explanation: "In competitive Brawl Stars, the map is divided into 3 lanes (left, mid, right). Each player typically controls one lane!"
    },
    {
        category: 'meta',
        difficulty: 'legendary',
        question: "Why is Crow considered a strong counter to healers like Poco?",
        options: [
            "His poison prevents enemies from attacking",
            "His poison reduces healing received by enemies",
            "He can one-shot any healer",
            "He moves faster than all healers"
        ],
        correct: 1,
        explanation: "Crow's poison significantly reduces healing received, making him a nightmare for healer-dependent compositions!"
    },
    {
        category: 'meta',
        difficulty: 'hard',
        question: "What is a 'comp' in Brawl Stars strategy?",
        options: [
            "A competition",
            "A team composition — the combination of brawlers chosen",
            "A computer-controlled player",
            "A combo attack"
        ],
        correct: 1,
        explanation: "A 'comp' (composition) refers to the specific combination of 3 brawlers your team picks. Good comps have synergy between brawler roles!"
    },
    {
        category: 'meta',
        difficulty: 'expert',
        question: "Which brawler type generally counters throwers like Dynamike and Barley?",
        options: [
            "Other throwers",
            "Long-range sharpshooters",
            "Assassins who can close the gap quickly",
            "Tanks with shields"
        ],
        correct: 2,
        explanation: "Assassins like Mortis and Leon counter throwers because they can quickly close the distance and eliminate them before they can react!"
    },
    {
        category: 'meta',
        difficulty: 'hard',
        question: "What does 'bush checking' mean?",
        options: [
            "Hiding in bushes all game",
            "Shooting into bushes to check if enemies are hiding there",
            "Removing bushes from the map",
            "Planting new bushes"
        ],
        correct: 1,
        explanation: "Bush checking is firing shots into bushes to reveal any hidden enemies — essential map awareness in every game mode!"
    },
    {
        category: 'meta',
        difficulty: 'expert',
        question: "What role does a 'gem carrier' play in Gem Grab?",
        options: [
            "They rush the enemy base",
            "They focus on collecting gems and staying alive, usually playing mid lane",
            "They only destroy walls",
            "They only heal teammates"
        ],
        correct: 1,
        explanation: "The gem carrier's job is to collect and hold gems while staying alive. They play mid, while 'aggro' and 'lane' players protect them!"
    },
    {
        category: 'meta',
        difficulty: 'expert',
        question: "Why are walls so important strategically in Brawl Stars?",
        options: [
            "They're just decoration",
            "They block projectiles and provide cover for positioning advantages",
            "They contain hidden power-ups",
            "They regenerate health"
        ],
        correct: 1,
        explanation: "Walls block most projectiles and provide critical cover. Wall-break abilities (like Colt's or Brock's supers) can totally shift map control!"
    }
];

// =========================================
// UPDATES & NEW CONTENT — 10 questions
// =========================================
const UPDATES_QUESTIONS = [
    {
        category: 'updates',
        difficulty: 'hard',
        question: "What rarity class is 'Ultra Legendary' in Brawl Stars?",
        options: [
            "The common starting rarity",
            "A tier below Chromatic",
            "The rarest brawler class, above Legendary",
            "A seasonal-only rarity"
        ],
        correct: 2,
        explanation: "Ultra Legendary is the rarest brawler class, sitting above the traditional Legendary tier — these brawlers are extremely hard to unlock!"
    },
    {
        category: 'updates',
        difficulty: 'hard',
        question: "What major Brawl Stars feature was planned to be completed by the end of 2025?",
        options: [
            "All brawlers getting voice lines",
            "All brawlers having Hypercharges",
            "All brawlers getting third Star Powers",
            "All maps being redesigned"
        ],
        correct: 1,
        explanation: "Supercell planned for every existing brawler to have their Hypercharge ability by end of 2025, with new brawlers launching with theirs!"
    },
    {
        category: 'updates',
        difficulty: 'expert',
        question: "At what Power Level do Hypercharges unlock?",
        options: [
            "9",
            "10",
            "11",
            "12"
        ],
        correct: 2,
        explanation: "Hypercharges unlock at Power Level 11, the maximum level. They supercharge a brawler's Super for a limited time!"
    },
    {
        category: 'updates',
        difficulty: 'legendary',
        question: "Which of these brawlers was introduced in 2025?",
        options: [
            "Spike",
            "Shade",
            "Sandy",
            "Surge"
        ],
        correct: 1,
        explanation: "Shade was one of the new brawlers introduced in 2025, joining Kaze, Gigi, Lumi, Ziggy, Pierce, Juju, and more!"
    },
    {
        category: 'updates',
        difficulty: 'hard',
        question: "What is a 'Chromatic' rarity brawler?",
        options: [
            "A brawler that changes color",
            "A brawler released with a Brawl Pass season whose rarity increases over time",
            "A limited-edition brawler you can never get again",
            "The weakest brawler class"
        ],
        correct: 1,
        explanation: "Chromatic brawlers debut as Legendary rarity during their Brawl Pass season, then become easier to find in subsequent seasons!"
    },
    {
        category: 'updates',
        difficulty: 'hard',
        question: "What is the Brawl Pass?",
        options: [
            "A one-time purchase to unlock all brawlers",
            "A seasonal progression system with free and premium reward tracks",
            "A PvP tournament ticket",
            "A monthly subscription for unlimited gems"
        ],
        correct: 1,
        explanation: "The Brawl Pass is a seasonal progression system with free rewards and a premium track that includes exclusive brawlers, skins, and more!"
    },
    {
        category: 'updates',
        difficulty: 'expert',
        question: "Which brawler was notably nerfed 11 times consecutively?",
        options: [
            "Leon",
            "Rosa",
            "Byron",
            "Surge"
        ],
        correct: 0,
        explanation: "Leon received a legendary 11 consecutive nerfs as Supercell tried to balance his invisibility mechanic. He kept being too strong!"
    },
    {
        category: 'updates',
        difficulty: 'legendary',
        question: "What is a 'Mastery' system in Brawl Stars?",
        options: [
            "A tutorial for new players",
            "A progression system that rewards playing specific brawlers with titles and cosmetics",
            "A way to increase brawler power beyond level 11",
            "An AI difficulty setting"
        ],
        correct: 1,
        explanation: "The Mastery system rewards dedicated play with specific brawlers, offering unique titles (like 'The Boss'), sprays, and profile icons!"
    },
    {
        category: 'updates',
        difficulty: 'hard',
        question: "What are 'Gears' in Brawl Stars?",
        options: [
            "Equipment for your brawler that provides passive stat boosts",
            "A type of currency",
            "Cosmetic items",
            "Power-ups found on maps"
        ],
        correct: 0,
        explanation: "Gears are equippable items that give passive bonuses like damage, shield, speed, or healing in specific conditions!"
    },
    {
        category: 'updates',
        difficulty: 'hard',
        question: "What are Sprays in Brawl Stars?",
        options: [
            "A type of attack",
            "Custom emotes you spray on the ground during matches",
            "Power-ups to boost damage",
            "Special paint for your brawler"
        ],
        correct: 1,
        explanation: "Sprays are cosmetic graffiti-style emotes you can spray on the ground during matches to taunt or celebrate!"
    }
];

// =========================================
// BONUS / PRACTICE — overflow questions (no leaderboard)
// =========================================
const BONUS_QUESTIONS = [
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What unique ability does Nani's Super 'Peep' have regarding the environment?",
        options: [
            "It can fly over walls and water",
            "It reveals enemies hidden in bushes",
            "It destroys obstacles on contact",
            "It creates a temporary shield"
        ],
        correct: 0,
        explanation: "Nani's Super 'Peep' is a manually controlled drone that can fly over all terrain, making it extremely versatile for reaching enemies behind cover!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "What is unique about Leon's main attack projectiles at maximum range?",
        options: [
            "They split into smaller projectiles",
            "They deal less damage the farther they travel",
            "They become invisible",
            "They pierce through enemies"
        ],
        correct: 1,
        explanation: "Leon's spinning blades deal massive damage up close but significantly less at long range, making him a deadly close-range assassin!"
    },
    {
        category: 'bonus',
        difficulty: 'hard',
        question: "Which brawler has a Star Power that hides allies inside the sandstorm?",
        options: [
            "Leon",
            "Sandy",
            "Crow",
            "Mortis"
        ],
        correct: 1,
        explanation: "Sandy's sandstorm hides allies within it, making THEM invisible — a powerful team support ability!"
    },
    {
        category: 'bonus',
        difficulty: 'hard',
        question: "What does Crow's poison effect do besides dealing damage?",
        options: [
            "Slows enemies by 20%",
            "Reduces enemy healing received",
            "Prevents enemies from using their Super",
            "Reveals enemies in bushes"
        ],
        correct: 1,
        explanation: "Crow's poison reduces the healing received by poisoned enemies, making him a fantastic counter to healers like Poco and Byron!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "How many projectiles does Leon fire with a single main attack?",
        options: [
            "2",
            "4",
            "3",
            "5"
        ],
        correct: 1,
        explanation: "Leon fires 4 spinning blade projectiles with each attack, which spread out at longer range but deal devastating damage up close!"
    },
    {
        category: 'bonus',
        difficulty: 'hard',
        question: "What does Brock's Gadget 'Rocket Laces' do?",
        options: [
            "Increases his reload speed",
            "Makes him jump using rocket boots",
            "His next rocket explodes on impact into 3 smaller rockets",
            "Creates a temporary wall"
        ],
        correct: 1,
        explanation: "Rocket Laces launches Brock into the air — it's essentially a jump/dash that lets him escape or reposition!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "What is the name of Belle's first Gadget?",
        options: [
            "Nest Egg",
            "Reverse Polarity",
            "Positive Feedback",
            "Shocking Bounty"
        ],
        correct: 0,
        explanation: "Belle's first Gadget 'Nest Egg' drops an invisible trap that slows and damages enemies who walk over it!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "Which brawler's Hypercharge causes enemies to be pulled into a specific area?",
        options: [
            "Gene",
            "Tara",
            "Frank",
            "Emz"
        ],
        correct: 1,
        explanation: "Tara's Hypercharge enhances her Super's gravity hole, making its pull even stronger and more devastating!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What was the original name of the game mode now known as 'Present Plunder'?",
        options: [
            "Flag Rush",
            "Gift Grab",
            "Trophy Thieves",
            "Capture the Flag"
        ],
        correct: 2,
        explanation: "Present Plunder was originally called 'Trophy Thieves' before being renamed with a holiday theme!"
    },
    {
        category: 'bonus',
        difficulty: 'hard',
        question: "What happens when you collect a Power Cube in Showdown?",
        options: [
            "You gain a speed boost",
            "You gain extra health and damage",
            "You gain a shield",
            "You unlock a special ability"
        ],
        correct: 1,
        explanation: "Each Power Cube gives your brawler bonus health and damage, making power cube collection crucial in Showdown!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "What is the purpose of the poison gas in Showdown?",
        options: [
            "It heals enemies to create chaos",
            "It shrinks the playable area over time to force fights",
            "It spawns stronger enemies",
            "It blocks Super abilities"
        ],
        correct: 1,
        explanation: "The poison gas slowly closes in from the edges of the map, forcing remaining brawlers closer together for final encounters!"
    },
    {
        category: 'bonus',
        difficulty: 'hard',
        question: "In Wipeout, what makes it different from regular elimination modes?",
        options: [
            "Brawlers can respawn after a short delay",
            "There are no objectives, just pure combat",
            "You need to wipe the entire enemy team, and they respawn after each wipe",
            "Only melee brawlers can be used"
        ],
        correct: 2,
        explanation: "In Wipeout, you score by wiping the entire enemy team. After being wiped, all three enemies respawn to fight again!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What is the tiebreaker mechanic in Gem Grab?",
        options: [
            "Sudden death with no respawns",
            "The team with more gems at time limit wins",
            "Both teams lose and it's a draw",
            "The gem mine spawns double gems"
        ],
        correct: 1,
        explanation: "If neither team reaches 10 gems, the team holding more gems when time runs out wins the match!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "How many trophies do you need to unlock the Power League?",
        options: [
            "2500",
            "3000",
            "4000",
            "4500"
        ],
        correct: 2,
        explanation: "Power League requires 4000 trophies and at least 12 brawlers to unlock competitive ranked play!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "How many Gadgets does each brawler have to choose from?",
        options: [
            "1",
            "2",
            "3",
            "4"
        ],
        correct: 1,
        explanation: "Each brawler has 2 Gadgets to choose from, but only 1 can be equipped per match!"
    },
    {
        category: 'bonus',
        difficulty: 'hard',
        question: "How many trophies does a brawler start with?",
        options: [
            "0",
            "10",
            "20",
            "50"
        ],
        correct: 0,
        explanation: "Every brawler starts at 0 trophies and gains trophies through victories in various game modes!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "At what trophy range does trophy decay (season reset) start affecting brawlers?",
        options: [
            "500",
            "550",
            "600",
            "750"
        ],
        correct: 0,
        explanation: "Brawlers above 500 trophies experience trophy decay during season resets, pushing them down closer to 500!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "What is the name of the feature that lets you play ranked competitive matches?",
        options: [
            "Trophy Road",
            "Club League",
            "Power League",
            "Championship Challenge"
        ],
        correct: 2,
        explanation: "Power League is the ranked competitive mode where players draft brawlers with bans, using a pick/counter-pick system!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "Which brawler was originally called 'Shaman' before being renamed?",
        options: [
            "Bo",
            "Gene",
            "Tara",
            "Sandy"
        ],
        correct: 0,
        explanation: "Bo was originally called 'Shaman' during the game's beta period before being renamed!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "Which new brawler from 2025 uses a ninja-themed kit?",
        options: [
            "Gigi",
            "Kenji",
            "Kaze (Ninja form)",
            "Both B and C"
        ],
        correct: 3,
        explanation: "Both Kenji (a dedicated samurai/ninja brawler) and Kaze's Ninja form bring Japanese warrior themes to Brawl Stars!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What does Gene's Super do?",
        options: [
            "Creates a healing circle",
            "Shoots a magic hand that pulls an enemy toward Gene",
            "Transforms Gene into a genie lamp",
            "Launches Gene forward at high speed"
        ],
        correct: 1,
        explanation: "Gene's Super launches a magic hand that grabs and pulls an enemy brawler all the way to Gene — perfect for isolating targets!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What is unique about Griff's attack pattern?",
        options: [
            "He throws a wide spread of coins in a fan shape",
            "His attack bounces off walls",
            "He fires a single precise shot",
            "His attack curves toward enemies"
        ],
        correct: 0,
        explanation: "Griff throws a widespread of coins and bills in a fan pattern, dealing more damage the more projectiles hit a single target!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What does Frank's Super do?",
        options: [
            "He slams the ground, stunning all enemies in range",
            "He charges forward bulldozing enemies",
            "He creates a protective dome",
            "He summons skeleton minions"
        ],
        correct: 0,
        explanation: "Frank's Super is a devastating ground slam that stuns all enemies caught in its area — but he pauses briefly before slamming, making timing crucial!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What does Gale's Super do?",
        options: [
            "Creates an ice wall",
            "Launches a massive snowball that pushes enemies back",
            "Blows a powerful gust of wind that pushes enemies back",
            "Freezes all enemies in place"
        ],
        correct: 2,
        explanation: "Gale's Super blasts a powerful gust of wind that pushes enemies back and can stun them if they hit a wall!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What happens when Colette attacks an enemy?",
        options: [
            "She deals a fixed amount of damage",
            "She deals damage equal to a percentage of the enemy's CURRENT health",
            "She steals health from the enemy",
            "She deals more damage to low-health enemies"
        ],
        correct: 1,
        explanation: "Colette's attack deals damage based on the enemy's current HP — she's designed to be effective against all health pools, especially tanks!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "In Heist, which type of brawlers are best for dealing damage to the safe?",
        options: [
            "Supports and healers",
            "Long-range high-DPS brawlers like Colt and Rico",
            "Throwers only",
            "Assassins"
        ],
        correct: 1,
        explanation: "High-DPS brawlers like Colt, Brock, and Rico can melt safes quickly. Their sustained damage output is key in Heist!"
    },
    {
        category: 'bonus',
        difficulty: 'hard',
        question: "What is 'auto-aiming' and what is its main disadvantage?",
        options: [
            "Automatic targeting; it always misses",
            "Tapping to auto-aim; it aims at the closest enemy, not always the best target",
            "A cheat code; it's banned",
            "Aiming assists; it only works with tanks"
        ],
        correct: 1,
        explanation: "Auto-aim (quick fire) shoots at the nearest enemy. Its main disadvantage is that it doesn't account for enemy movement or prioritize the best target!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "What is the 'safe zone' strategy in Showdown?",
        options: [
            "Hiding in a bush the entire game",
            "Playing at the edge of the safe zone, moving inward as gas closes",
            "Only collecting power cubes near spawn",
            "Teaming with every player"
        ],
        correct: 1,
        explanation: "The safe zone strategy involves staying near the storm's edge and moving inward as it shrinks, avoiding early fights while keeping options open!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "What new brawler was named after a type of small fruit/berry?",
        options: [
            "Angelo",
            "Berry",
            "Clancy",
            "Melody"
        ],
        correct: 1,
        explanation: "Berry is literally named after a berry! They joined the growing roster of creatively named brawlers in 2025!"
    },
    {
        category: 'bonus',
        difficulty: 'hard',
        question: "In Club League, what is the purpose of Club Coins?",
        options: [
            "They're used to buy skins",
            "They're used to purchase Power Points and progression items in Club Shop",
            "They're only for decoration",
            "They're used to enter special events"
        ],
        correct: 1,
        explanation: "Club Coins earned from Club League are spent in the Club Shop to buy Power Points, Gears, and other progression items!"
    },
    {
        category: 'bonus',
        difficulty: 'expert',
        question: "Which brawler trio is themed around a Mexican Day of the Dead celebration?",
        options: [
            "The Retropolis Trio",
            "The Junker Family",
            "The Undead Trio (Poco, El Primo, and others)",
            "The Super City Trio"
        ],
        correct: 2,
        explanation: "Poco and related brawlers have strong Day of the Dead (Día de los Muertos) themes with their skeleton designs and musical abilities!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "Which brawler was a caricature of a former Brawl Stars designer, with Scottish roots?",
        options: [
            "Barley",
            "Dynamike",
            "Penny",
            "8-Bit"
        ],
        correct: 0,
        explanation: "Barley's design was influenced by a former team member! His Scottish bartender persona has some fun dev team origins!"
    },
    {
        category: 'bonus',
        difficulty: 'legendary',
        question: "What is the maximum trophy count you can gain from a single 3v3 victory?",
        options: [
            "6",
            "8",
            "10",
            "12"
        ],
        correct: 1,
        explanation: "You can gain a maximum of 8 trophies from winning a 3v3 match, though the amount decreases at higher trophy ranges!"
    }
];

// =========================================
// BUILD THE COMBINED QUESTIONS OBJECT
// =========================================
const QUESTIONS_BY_CATEGORY = {
    master: MASTER_QUESTIONS,
    abilities: ABILITIES_QUESTIONS,
    modes: MODES_QUESTIONS,
    stats: STATS_QUESTIONS,
    lore: LORE_QUESTIONS,
    meta: META_QUESTIONS,
    updates: UPDATES_QUESTIONS,
    bonus: BONUS_QUESTIONS
};
