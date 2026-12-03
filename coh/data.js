// Kategorie Company of Heroes edice (CoH1, CoH2, CoH3). Data ověřena 3. 12. 2026.
// Úrovně podle toho, jak často se věc skutečně hraje:
//   t1 = nejhranější (10 b), t2 = často (35 b), t3 = méně (70 b), t4 = nejméně hrané (100 b)
// Odpovědi oddělené čárkou, varianty jedné odpovědi svislítkem |
//
// ZDROJE:
// - CoH3 battlegroupy: cohdb.com/battlegroups, patch 3.0.4, počet výběrů (Mechanized 15 431 ... Italian Partisan 1 373)
// - CoH3 mapy: coh3stats.com/stats/maps, 25. 11.–3. 12. 2026, počet her ve všech režimech
// - CoH3 frakce: coh3stats.com, 90 366 her (Wehr 32 %, USF 25 %, Brits 25 %, DAK 18 %)
// - CoH2 commandeři a mapy: coh2stats.com, poslední měsíc; commandeři = podíl výběrů v rámci frakce (1v1 + 4v4)
// - CoH2 frakce: coh2stats.com, 6 823 her (Wehrmacht 9 665, OKW 8 999, Soviet 8 371, British 5 786, USF 4 507)
// - CoH2 kampaň: Steam global achievements (dokončení mise na Conscript), mise 1 = 40,7 % ... mise 14 = 10,7 %
// - CoH1: pro CoH1 neexistují veřejné statistiky hraní ani Steam achievementy. Mise jsou proto seřazené podle pořadí
//   v kampani (stejný úbytek hráčů jako ukazují data CoH2) a expanze (Opposing Fronts, Tales of Valor) jsou vzácnější
//   než základní hra. Seznam misí: strategywiki.org, gamepressure.com.
window.KATEGORIE = [
  {
    zadani: "Battlegroupy v CoH3",
    t1: "Mechanized Battlegroup|Mechanized, Breakthrough Battlegroup|Breakthrough, Heavy Armor Battlegroup|Heavy Armor, Airborne Battlegroup|Airborne, Indian Artillery Battlegroup|Indian Artillery, Italian Coastal Battlegroup|Italian Coastal",
    t2: "Advanced Infantry Battlegroup|Advanced Infantry, Elite Forces Battlegroup|Elite Forces, Terror Battlegroup|Terror, Italian Infantry Battlegroup|Italian Infantry, Special Operations Battlegroup|Special Operations|Special Ops, Air and Sea Battlegroup|Air and Sea, Armored Battlegroup|Armored, Luftwaffe Battlegroup|Luftwaffe",
    t3: "Heavy Weapons Battlegroup|Heavy Weapons, Australian Defense Battlegroup|Australian Defense|Australian Defence, Siege Breaker Battlegroup|Siege Breaker, Canadian Shock Battlegroup|Canadian Shock, Free French Battlegroup|Free French, Polish Cavalry Battlegroup|Polish Cavalry, Italian Combined Arms Battlegroup|Italian Combined Arms, Last Stand Battlegroup|Last Stand, Armored Support Battlegroup|Armored Support|Armoured Support, Panzerjäger Kommand Battlegroup|Panzerjäger Kommand|Panzerjager Kommand",
    t4: "Kriegsmarine Battlegroup|Kriegsmarine, Battlefield Espionage Battlegroup|Battlefield Espionage, Special Service Battlegroup|Special Service, Italian Partisan Battlegroup|Italian Partisan"
  },
  {
    zadani: "Mapy v CoH3",
    t1: "Radarstation Mammut, Turin Steelworks, Winter Line, Monte Cavo, Oasis Depot, Foggia Airfield, Ancona Railyard, Oliveto Citra, Alam el Halfa",
    t2: "Red Ball Express, Rapido River Crossing|Rapido River, Steppes, Sousse Wetlands, Mignano Gap, Black Gold, Castello della Nebbia, Powderkeg, Faymonville, Langres Winter|Langres, Road to Tunis, Villa Fiore, Crossing in the Woods, Tuscan Vineyard, Twin Beaches, Operation Eindhoven, Elst Outskirts, Djebel Pass, Campbell's Convoy, Pachino Farmlands",
    t3: "Taranto Coastline, Bologna, Angoville, Pachino Stalemate, Égletons|Egletons, Butcher & Bolt|Butcher and Bolt, Wadi Darnah, Alamein, Pisa Centrale, Santuario, Day 101, Torrente, Benghazi, Gazala Landing Ground|Gazala, Gabès Gap|Gabes Gap, Mignano Summit, Longstop Hill, Sedjenane Marshes, Gothic Line, Across the Savio, L'Aquila|LAquila",
    t4: "Semois, Road to Primosole|Primosole, Lorraine, Aere Perennius, Montherme"
  },
  {
    zadani: "Commandeři v CoH2",
    t1: "Guard Motor Coordination Tactics|Guard Motor|GMC, Spearhead Doctrine|Spearhead, Soviet Shock Army|Shock Army, Joint Operations Doctrine|Joint Operations, Mobile Assault Regiment|Mobile Assault, Jaeger Armor Doctrine|Jaeger Armor, German Mechanized Doctrine|German Mechanized, Airborne Company, Infantry Company, Shock Rifle Frontline Tactics|Shock Rifle Frontline, Defensive Tactics",
    t2: "Lend Lease Assault Regiment, Soviet Combined Arms Army, Strategic Reserves Doctrine|Strategic Reserves, Royal Engineer Regiment|Royal Engineers, Elite Troops Doctrine|Elite Troops, Airborne Troops Tactics|Airborne Troops, Mechanized Assault Doctrine|Mechanized Assault, Breakthrough Doctrine, Feuersturm Doctrine|Feuersturm, Guard Rifle Combined Arms Tactics|Guard Rifle Combined Arms, Overwatch Doctrine|Overwatch, Storm Doctrine|Storm, Heavy Cavalry Company|Heavy Cavalry, Luftwaffe Ground Forces Doctrine|Luftwaffe Ground Forces, Elite Armored Doctrine|Elite Armored, Urban Assault Company|Urban Assault, Grand Offensive Doctrine|Grand Offensive, Assault Support Doctrine|Assault Support, Counterattack Tactics|Counterattack, German Infantry Doctrine|German Infantry, Jaeger Infantry Doctrine|Jaeger Infantry, Royal Artillery Regiment|Royal Artillery",
    t3: "Mechanized Support Tactics|Mechanized Support, Soviet Industry Tactics|Soviet Industry, Festung Support Doctrine|Festung Support, Armored Assault Tactics|Armored Assault, Armor Company, Special Weapons Regiment|Special Weapons, Festung Armor Doctrine|Festung Armor, Urban Defense Tactics|Urban Defense, Recon Support Company|Recon Support, Fortifications Doctrine|Fortifications, Tank Hunter Tactics|Tank Hunter, Blitzkrieg Doctrine|Blitzkrieg, Vanguard Operations Regiment|Vanguard Operations, Lend Lease Tactics, Commando Regiment, Soviet Reserve Army, Tactical Support Regiment, Terror Tactics, Rifle Company, Special Operations Doctrine, Tactical Support Company, Advanced Emplacement Regiment|Advanced Emplacement, Defensive Doctrine, Encirclement Doctrine|Encirclement, Lightning War Doctrine|Lightning War, NKVD Rifle Disruption Tactics|NKVD, Close Air Support Doctrine|Close Air Support, Shock Motor Heavy Tactics|Shock Motor Heavy",
    t4: "Advanced Warfare Tactics|Advanced Warfare, Fortified Armor Doctrine|Fortified Armor, Scavenge Doctrine|Scavenge, Luftwaffe Supply Doctrine|Luftwaffe Supply, Mechanized Company, Anti-Infantry Tactics|Anti-Infantry, Mobile Defense Doctrine|Mobile Defense, Osttruppen Doctrine|Osttruppen, Partisan Tactics|Partisan, Conscripts Support Tactics|Conscripts Support"
  },
  {
    zadani: "Mapy v CoH2",
    t1: "Red Ball Express, Whiteball Express, Port of Hamburg, Road to Arnhem, Essen Steelworks, Lienne Forest, Crossing in the Woods",
    t2: "Hill 400, Crossroads, Arnhem Outskirts, Mill Road, Bayeux, Eindhoven Country, Faymonville Approach|Faymonville, Road to Kharkov, Bocage, Highway to Baku, Amilly Fields, Langreskaya, Steppes, Vilshanka, Crossroads Winter, Lanzerath Ambush|Lanzerath, Elst Outskirts, Nordwind, Wolfheze, Kholodny Ferma, Belgorod, Fields of Winnekendonk|Winnekendonk",
    t3: "Nexus, Dreux Scout, Across the Rhine, Ploiesti Outskirts|Ploiesti, City 17, Ettelbruck Station|Ettelbruck, Rails and Metal, Rzhev Frontline|Rzhev, Lorch Assault, Minsk Pocket, Angermünde|Angermunde, Oka River, La Gleize Breakout|La Gleize, General Mud",
    t4: "Moscow Outskirts, Vaux Farmlands, The West Wall|West Wall"
  },
  {
    zadani: "Mise kampaně CoH2 (Rudá armáda)",
    t1: "Stalingrad Rail Station, Scorched Earth, Support is on the Way",
    t2: "The Miraculous Winter|Miraculous Winter, Stalingrad, Stalingrad Aftermath",
    t3: "Land Bridge to Leningrad, Tiger Hunting, Radio Silence, Lublin",
    t4: "Behind Enemy Lines, Poznań|Poznan, Halbe, Reichstag"
  },
  {
    zadani: "Frakce v sérii Company of Heroes",
    t1: "Wehrmacht|Ostheer|Němci, US Forces|USF|Američané|USA",
    t2: "British Forces|Britové|UKF, Sověti|Soviets|Rudá armáda|Sovětský svaz, OKW|Oberkommando West",
    t3: "DAK|Afrikakorps|Deutsches Afrikakorps",
    t4: "Panzer Elite"
  },
  {
    zadani: "Mise kampaní v CoH1 (včetně expanzí)",
    t1: "Omaha Beach|Omaha, Vierville, Carentan, Carentan Counterattack",
    t2: "Montebourg, Cherbourg, Sottevast, St. Fromond|Saint Fromond, Hill 192",
    t3: "St. Lo|Saint Lo|Saint-Lô, Hebecrevon, Mortain, Mortain Counterattack, Autry, Chambois",
    t4: "D-Day +1, Operation Epsom|Epsom, Operation Windsor|Windsor, Operation Jupiter|Jupiter, Operation Charnwood|Charnwood, Operation Goodwood|Goodwood, Liberation of Caen|Caen, Cauquigny: Drop on the Causeway|Drop on the Causeway, Battle Over Cauquigny|Cauquigny, The Grey Castle|Grey Castle, Trun: Swatting Flies|Swatting Flies, City Under Siege, The Exodus Begins|Exodus Begins, Tiger Ace, Falaise Pocket|Falaise, Causeway"
  },
  {
    zadani: "Doktríny a company v CoH1",
    t2: "Infantry Company|Infantry, Airborne Company|Airborne, Armor Company|Armor, Blitzkrieg Doctrine|Blitzkrieg, Defensive Doctrine|Defensive, Terror Doctrine|Terror",
    t3: "Royal Commandos|Commandos, Royal Engineers|Engineers, Royal Artillery|Artillery, Tank Destroyer Tactics|Tank Hunter Tactics|Tank Destroyer, Luftwaffe Tactics|Luftwaffe, Scorched Earth Tactics|Scorched Earth"
  }
];
