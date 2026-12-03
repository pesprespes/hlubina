// Kategorie R6 edice (Rainbow Six Siege X), stav k Y11S4 Operation Vital Signal (prosinec 2026).
// Úrovně podle toho, jak často se věc ve hře skutečně hraje/používá:
//   t1 = nejčastější (10 b), t2 = časté (35 b), t3 = méně časté (70 b), t4 = nejméně hrané (100 b)
// Odpovědi oddělené čárkou, varianty jedné odpovědi svislítkem |
//
// ZDROJE (ověřeno 3. 12. 2026):
// - Seznam 78 operátorů: oficiální stránka Ubisoft game-info/operators
// - Pick rate (presence) operátorů: Ubisoft Designer's Notes (Ranked, PC, Platinum+), Y10S2.3 přes siege.gg,
//   Y11S3.1 a Y11S3.3 přes boostingmarket.com a timesaver.gg, nejméně hraní: siege.gg (Clash, Sens),
//   esportstales.com (Kapkan, Frost, Ela), timesaver.gg Y11S3.3 (Kapkan, Rook), cyberpost.co (Nøkk),
//   Ubisoft Y11S3 Designer's Notes (Kali "rarely a reason to slot her")
// - Mapy: 27 map z oficiálního indexu Ubisoftu, ranked pool Y11S3/Y11S4 (timesaver.gg),
//   pick rate map z R6 Analyst (esportstales.com)
// - Zbraně: nejpoužívanější loadout každého operátora Y11S3.3 (timesaver.gg), váženo pick rate operátora
// - Esport: týmy BLAST R6 Major Osaka 2026 (strafe.com), vítěz FaZe Clan
// - Callouty Bank: timesaver.gg, liquipedia.net
window.KATEGORIE = [
  {
    zadani: "Útočníci (attackers)",
    t1: "Ace, Solid Snake|Snake, Ash, Thermite",
    t2: "Dokkaebi|Dokki, Buck, Blackbeard|BB, Nomad, Twitch, Thatcher, Ram",
    t3: "Hibana, Maverick, Fuze, Sledge, Zofia, Iana, Jackal, Grim, Deimos, Montagne|Monty, Lion, Brava, Flores, Gridlock, Zero|Sam Fisher, IQ, Glaz, Finka, Capitão|Capitao, Ying, Blitz, Amaru, Osa, Rauora, Striker",
    t4: "Sens, Nøkk|Nokk, Kali"
  },
  {
    zadani: "Obránci (defenders)",
    t1: "Doc, Thorn, Mute, Bandit, Valkyrie|Valk, Mira, Kaid, Azami",
    t2: "Lesion, Goyo, Castle, Fenrir, Vigil, Aruni, Warden, Smoke, Jäger|Jager|Jaeger",
    t3: "Echo, Maestro, Alibi, Melusi, Wamai, Thunderbird, Solis, Oryx, Mozzie, Pulse, Caveira|Cav, Tachanka|Lord Tachanka|Chanka, Tubarão|Tubarao, Skopós|Skopos, Denari, Noor, Sentry",
    t4: "Clash, Rook, Kapkan, Frost, Ela"
  },
  {
    zadani: "Mapy",
    t1: "Bank, Border, Chalet, Clubhouse|Club House, Kafe Dostoyevsky|Kafe, Oregon, Villa, Coastline",
    t2: "Consulate, Kanal, Fortress, Lair, Nighthaven Labs|Nighthaven, Outback, Calypso Casino|Casino",
    t3: "Theme Park, Emerald Plains, Skyscraper",
    t4: "Favela, Stadium Alpha, Stadium Bravo|Stadium, House, Tower, Presidential Plane|Plane, Yacht, Hereford Base|Hereford, Close Quarter"
  },
  {
    zadani: "Zbraně",
    t1: "AK-12|AK12, F2, R4-C|R4C, 556xi, MP5, MP7, Vector .45 ACP|Vector, MPX, UZK50Gi|UZK, TCSG12, 9x19VSN|VSN, MP5K",
    t2: "C8-SFW|C8, Mk17 CQB|Mk17, ARX200|ARX, XK23, L85A2, T-5 SMG|T5, UMP45|UMP, K1A, P10 RONI|RONI, FMG-9|FMG, 416-C Carbine|416C, Commando 9, Scorpion EVO 3 A1|Scorpion|Evo, 5.7 USG, P9, SMG-11|SMG11, Super Shorty|Shorty, Bailiff 410|Bailiff, ITA12S, C75 Auto|C75, P12, Bearing 9, TACIT .45|TACIT",
    t3: "G8A1, PARA-308|Para 308, AK-74M|AK74, Spear .308|Spear, AR33, OTs-03|OTS, F90, 552 Commando, Type-89|Type 89, C7E, CSRX 300|CSRX, V308, M4, 417, SC3000K, T-95 LSW|T95, M762, Mx4 Storm|Mx4, M12, 9mm C1, ALDA 5.56|Alda, PCX-33, P90, MBZ-19|MBZ, Mk 14 EBR|Mk14, AR-15.50, P226 Mk 25|P226, Mk1 9mm, GSh-18, PRB92, .44 Mag Semi-Auto, D-50|Deagle, P229, P-10C, Q-929, RG15, SPSMG9, PMM, LFP586, Glaive-12, Reaper MK2|Reaper",
    t4: "Gonne-6, Luison, .44 Vendetta|Vendetta, SDP 9mm, M1014, Le Roc Shield, G52-Tactical Shield, CCE Shield MK2"
  },
  {
    zadani: "Gadgety",
    t1: "dron|drone, ostnatý drát|barbed wire|drát, Nitro Cell|C4, Claymore, Breach Charge|soft breach, smoke granát|Smoke Grenade|smoke, Stun Grenade|flashka|flash",
    t2: "Frag Grenade|frag|granát, Hard Breach Charge|hard breach, Impact EMP Grenade|EMP, Impact Grenade|impact, Bulletproof Camera|bp cam, Deployable Shield|deployable, Proximity Alarm|prox alarm, zpevnění|reinforcement, barikáda|barricade",
    t3: "Soliton Radar Mk. III|Soliton Radar|radar, S.E.L.M.A. Aqua Breacher|SELMA, Exothermic Charge, Breaching Rounds, Razorbloom Shell|Razorbloom, E-HEAL Monitor|E-HEAL, Signal Disruptor|jammer|mute jammer, Shock Wire|shock wires, Black Mirror, Rtila Electroclaw|electroclaw, Kiba Barrier|kiba, Active Defense System|ADS, Gu mines|Gu, Volcán|volcan, Shock Drone, Jegeo Payload, Trax Stingers|trax, Heartbeat Sensor, X-KAIROS, Cluster Charge, Eyenox, Gemini Replicator, Surya Gate, Glance, F-NATT Scan Mine|F-NATT",
    t4: "Welcome Mat, Grzmot Mine|grzmot, Armor Pack, Evil Eye, Yokai, Prisma, Banshee, Mag-NET|magnet, Kona Station|kona, SPEC-IO, Shumikha Launcher|Shumikha, Horus Lance, T.R.I.P. Connector|TRIP, D.O.M. Panel Launcher|DOM, EE-ONE-D, V-Lance, Candela"
  },
  {
    zadani: "Slang a pojmy ze Siege",
    t1: "plant, defuse|defuser, drone|dronování|droning, rotace|rotation, roam|roamer|roaming, clutch, ace, peek",
    t2: "spawnpeek|spawn peek, runout|run out, vertical|vertikál, soft wall|softwall, hatch, wallbang, anchor, entry|entry frag, flank, prefire, crossfire, utility|utilka, lurk|lurker, prep phase|prep, headshot|hs, ban|ban phase, overtime, reverse plant",
    t3: "denial|deny, dbno|down, revive, trade|trading, retake, default plant|default, off angle, jiggle peek, shoulder peek, lean|leaning, smurf, boost|boosting, carry, igl|in-game leader, hard breacher, intel, flank watch, callout|call, nade",
    t4: "tower peek, shield push, rotation hole, murder hole|murderhole, hatch denial, plant denial, double peek, wide swing, refrag, ninja defuse, fake plant, peeker's advantage|peekers advantage, mantle, rappel peek, upside-down rappel"
  },
  {
    zadani: "Herní režimy a playlisty",
    t1: "Ranked, Quick Match|quick|quickplay, Unranked",
    t2: "Bomb, Team Deathmatch|Deathmatch|TDM, Arcade, Siege Cup, Solo/Duo|Solo Duo, Flex",
    t3: "Secure Area|secure, Hostage, Legend Division|Legend, 1v1 Arcade|1v1, 3v3 Arcade|3v3, Testing Grounds, Dual Front, Custom Game|custom",
    t4: "Grand Larceny, Freeze For All|Permafrost, Golden Gun, Doktor's Curse, Outbreak, Terrorist Hunt|T-hunt, Situations"
  },
  {
    zadani: "Esportové týmy v R6",
    t1: "FaZe Clan|FaZe, G2 Esports|G2, Team Liquid|Liquid, DarkZero Esports|DarkZero|DZ, w7m|Fluxo W7M|Fluxo",
    t2: "Shopify Rebellion|Shopify, M80, Team Falcons|Falcons, Virtus.pro|VP, FURIA|Furia, Geekay Esports|Geekay, Team Secret|Secret, Cloud9|C9, 100 Thieves|100T",
    t3: "LOS, Dplus|Dplus Kia, CAG|CAG by VARREL",
    t4: "EDward Gaming|EDG, All Gamers, TYLOO, KINGZERO eSports|Kingzero|Kingzone, Sharper Esport|Sharper, Weibo Gaming|Weibo, ENTERPRISE Esports|Enterprise"
  },
  {
    zadani: "Místnosti na mapě Bank",
    t1: "Lockers, CCTV Room|CCTV, Tellers' Office|Tellers, Archives, Staff Room|Staff, Open Area, CEO Office|CEO, Executive Lounge|Executive",
    t2: "Vault, Server Room|Server, Main Stairs|Main, Blue Stairs|Blue, Garage, Lobby, Square, Skylight",
    t3: "ATMs|ATM, Garage Ramp, Electrical, Stock Trading, Conference Room|Conference, Top Main, Top Square, Janitor|Closet, Elevators, Boulevard, Jewelry Front|Jewelry, Back Alley",
    t4: "Banana, Printer, E-Box|Electric, 0F Tunnel|Tunnel, Plaza, Parking Garage Roof, High Roof|Bank Roof"
  }
];
