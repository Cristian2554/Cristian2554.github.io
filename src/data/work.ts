export interface Link { label: string; url: string }

export interface Job { when: string; title: string; text: string; links?: Link[] }

/** `image` is optional: put the file in public/ and write its path, e.g. '/projects/battletank.jpg'. */
export interface Card { name: string; meta: string; text: string; links?: Link[]; image?: string }

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const gh = (repo: string) => [{ label: 'Code on GitHub', url: `https://github.com/Cristian2554/${repo}` }];

export const experience: Job[] = [
  { when: '2022 – now', title: 'Lead Programmer & Tech Owner, Ubisoft Barcelona', text: "Rainbow Six Siege. I lead the gameplay and UI programmers, some directly and some through another lead who shares the load. For about a year I've also been Tech Owner for the Player Experience Domain, which is basically everything outside the match: matchmaking, game modes and settings, progression and social features. I make sure what we build there is coherent, reusable and scalable, working with programmers, producers, designers and directors. These days my own coding happens on side projects." },
  { when: '2023 – 2024', title: 'Curriculum Director, Full Cycle Game Academy', text: 'Designed the Unreal Engine 5 curriculum and coordinated every discipline taught. Part-time and remote.', links: [{ label: 'Watch the academy video', url: yt('32xSTkqTmWg') }] },
  { when: '2021 – 2022', title: 'Lead Game Developer, Gamecan', text: 'I started as a programmer and grew into a lead, eventually leading a team of ten on Unreal Engine 4 multiplayer games in Pärnu, Estonia: planning, performance and gameplay features for PC and consoles.' },
  { when: '2021 – 2022', title: 'Unreal Engine Professor, University of Tartu', text: 'Taught programming, AI and animation in the Unreal Engine games course.' },
  { when: '2018 – 2021', title: 'Gameplay Programmer, On3D Studios', text: 'Built gameplay architecture and combat systems for action games in Unreal Engine 4, in Bogotá.' },
  { when: '2018', title: 'Research Assistant, Universidad de Los Andes', text: 'Helped research and write academic papers in computer science.' },
  { when: '2016 – 2017', title: 'Junior Programmer, Umbra Interactive', text: 'VR and interactive marketing apps in Unreal Engine 4 and Unity.' },
];

export const games: Card[] = [
  { name: 'Rainbow Six Siege', meta: 'Ubisoft Barcelona · Lead Gameplay Programmer', text: 'Seasonal features for a live competitive shooter, from planning to release.', links: [{ label: 'Watch the trailer', url: yt('Pe1YRdeDJd8') }] },
  { name: 'Star Trek: Resurgence', meta: 'Gamecan · Gameplay Programmer', text: 'A story adventure made with Dramatic Labs and Bruner House. Gameplay features, code upkeep and technical direction.', links: [{ label: 'Watch the trailer', url: yt('N9riy3BhlkE') }] },
  { name: 'Maximum Football', meta: 'Gamecan · Lead Programmer', text: 'A football sim for PC and consoles. Gameplay, UI, AI and core systems with a team of about eight.', links: [{ label: 'Watch the trailer', url: yt('5KGijJrXxYc') }] },
  { name: 'Danger Team', meta: 'On3D Studios · Combat Programmer', text: 'A free-flow combat brawler where you control a team of three spies.', links: [{ label: 'Watch the arena demo', url: yt('0zjhn2xRvGs') }] },
  { name: 'Relentless', meta: 'On3D Studios · Combat Programmer', text: 'A third-person brawler. Combat and animation integration.', links: [{ label: 'Watch the video', url: yt('3V6QkOoiRm4') }] },
  { name: 'VR at the mall', meta: 'Umbra Interactive · VR Programmer', text: 'Christmas Route, Snowball VR and Ultimate Racer: three VR experiences for the Fontanar mall in Bogotá.', links: [{ label: 'Christmas Route', url: yt('LnAcX8YYlx4') }, { label: 'Snowball VR', url: yt('vHKvtjAGRZM') }, { label: 'Ultimate Racer', url: yt('lGBqK7MQlU8') }] },
];

export const projects: Card[] = [
  { name: 'Dungeon Crawler', meta: 'Godot 4 · GDScript · In development', text: 'A 3D co-op extraction dungeon crawler. Go down, manage food, water and light, and get out with your haul, or lose it. Designed for 2 to 4 players, with an in-game dungeon editor.' },
  { name: 'Godot Ability System', meta: 'Godot 4 · GDScript · Private for now', text: "A cut-down take on Unreal's Gameplay Ability System: attributes, effects, tags and abilities as data." },
  { name: 'Godot Third Person Template', meta: 'Godot 4 · GDScript · Private for now', text: 'Movement, camera, interaction and abilities, set up to be built with Claude Code.' },
  { name: 'GASToolbelt', meta: 'C++ · Unreal Engine', text: "A plugin with the functions I've built for the Gameplay Ability System.", links: gh('GASToolbelt') },
  { name: 'ThirdPersonGAS', meta: 'C++ · Unreal Engine', text: 'A third-person template using GAS and a custom input component from my own library.', links: gh('ThirdPersonGAS') },
  { name: 'BattleTank', meta: 'C++ · Unreal Engine 4', text: 'Built while taking an online Unreal course: an open-world, head-to-head tank fight with simple AI and terrain.', links: gh('BattleTank') },
  { name: 'Monasterio', meta: 'Unity · 2D prototype', text: "My first game ever. You're a monk who wakes up in a monastery where everyone seems stuck in time. I designed and programmed it.", links: [{ label: 'Play it on itch.io', url: 'https://kadilack.itch.io/monasterio' }] },
];
