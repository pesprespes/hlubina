// Kategorie edice LETECKÉ KATASTROFY. Data ověřena 3. 12. 2026.
// Body podle toho, jak známá je událost: počet zobrazení článku na anglické Wikipedii za posledních 30 dní
// (XTools, xtools.wmcloud.org). V každé kategorii: nejčtenější čtvrtina = 10 b ... nejméně čtená čtvrtina = 100 b.
// Čísla zobrazení jsou u každé položky v komentáři.
window.KATEGORIE = [
  {
    zadani: "Letecké katastrofy do roku 1989",
    // t1: Tenerife airport disaster 70163; Japan Air Lines Flight 123 66883; American Airlines Flight 191 65752; Delta Air Lines Flight 191 23422; Munich air disaster 23144; Air Florida Flight 90 21400
    t1: "Tenerife 1977|Tenerife|KLM 4805|Pan Am 1736|Los Rodeos, JAL 123|Japan Air Lines 123|JAL123|Osutaka, American Airlines 191 (Chicago 1979)|AA 191|AA191|Chicago 1979|O'Hare 1979, Delta 191 (Dallas 1985)|Delta 191|Dallas 1985|DFW 1985, Mnichov 1958|Munich 1958|Manchester United 1958|Busby Babes, Air Florida 90|Air Florida|Potomac 1982",
    // t2: Eastern Air Lines Flight 401 19244; Saudia Flight 163 17273; Northwest Airlines Flight 255 16301; Pacific Southwest Airlines Flight 182 15673; Turkish Airlines Flight 981 14628
    t2: "Eastern Air Lines 401|Eastern 401|EA 401|Everglades 1972, Saudia 163|Rijád 1980|Riyadh 1980, Northwest 255|Northwest Airlines 255|Detroit 1987, PSA 182|Pacific Southwest 182|San Diego 1978, Turkish Airlines 981|THY 981|Ermenonville",
    // t3: 1956 Grand Canyon mid-air collision 9709; Air Canada Flight 797 8471; LOT Polish Airlines Flight 5055 7197; Air New Zealand Flight 901 4821; Superga air disaster 4750; BOAC Flight 781 4374
    t3: "Grand Canyon 1956|Grand Canyon, Air Canada 797|Cincinnati 1983, LOT 5055|Kabaty|Varšava 1987, Air New Zealand 901|Erebus|Mount Erebus|TE901, Superga 1949|Superga|Grande Torino, BOAC 781|Comet Elba|Elba 1954",
    // t4: 1976 Zagreb mid-air collision 2721; Aeroflot Flight 3352 1807; British Airtours Flight 28M 944; Arrow Air Flight 1285 746; Avianca Flight 52 425
    t4: "Záhřeb 1976|Zagreb 1976|srážka nad Záhřebem, Aeroflot 3352|Omsk 1984, British Airtours 28M|Manchester 1985|28M, Arrow Air 1285|Gander 1985, Avianca 52|Cove Neck"
  },
  {
    zadani: "Letecké katastrofy 1990–2009",
    // t1: American Airlines Flight 587 127996; Air France Flight 447 72543; Alaska Airlines Flight 261 67191; TWA Flight 800 58867; Air France Flight 4590 35084; Gol Transportes Aéreos Flight 1907 32108
    t1: "American Airlines 587|AA 587|AA587|Queens 2001, Air France 447|AF447|AF 447|Rio–Paříž, Alaska Airlines 261|Alaska 261, TWA 800|TWA800, Concorde 2000|Concorde|Air France 4590|Gonesse, Gol 1907|Gol Transportes Aéreos 1907",
    // t2: Helios Airways Flight 522 28907; 2002 Überlingen mid-air collision 26972; ValuJet Flight 592 23766; Aeroflot Flight 593 23525; Colgan Air Flight 3407 22184; Swissair Flight 111 21344
    t2: "Helios 522|Helios Airways 522|Helios|Grammatiko, Überlingen 2002|Überlingen|Uberlingen|Bashkirian 2937, ValuJet 592|ValuJet|Everglades 1996, Aeroflot 593|Meždurečensk 1994, Colgan Air 3407|Colgan 3407|Buffalo 2009, Swissair 111|SR111|Halifax 1998",
    // t3: 1996 Charkhi Dadri mid-air collision 17520; Korean Air Flight 801 13631; EgyptAir Flight 990 13304; Comair Flight 5191 10761; China Airlines Flight 611 10686; American Airlines Flight 965 9988
    t3: "Charkhi Dadri 1996|Charkhi Dadri, Korean Air 801|Guam 1997, EgyptAir 990|MS990, Comair 5191|Lexington 2006, China Airlines 611|CI611, American Airlines 965|AA 965|Cali 1995",
    // t4: Spanair Flight 5022 9562; Lauda Air Flight 004 9339; Birgenair Flight 301 8879; Aeroperú Flight 603 7090; 2001 Linate Airport runway collision 5568
    t4: "Spanair 5022|Spanair|Madrid 2008, Lauda Air 004|Lauda Air|Lauda 004, Birgenair 301|Birgenair, Aeroperú 603|Aeroperu 603|Aeroperú, Linate 2001|Linate|Milán Linate"
  },
  {
    zadani: "Letecké katastrofy od roku 2010",
    // t1: Malaysia Airlines Flight 370 121125; Air India Flight 171 71460; 2025 Potomac River mid-air collision 57252; UPS Airlines Flight 2976 50203; Germanwings Flight 9525 36674; Azerbaijan Airlines Flight 8243 36070
    t1: "MH370|Malaysia Airlines 370|MH 370, Air India 171|AI171|Ahmadábád 2025|Ahmedabad 2025, Potomac 2025|American Eagle 5342|srážka nad Potomacem|Washington 2025, UPS 2976|UPS Airlines 2976|Louisville 2025, Germanwings 9525|Germanwings|4U9525, Azerbaijan Airlines 8243|AZAL 8243|Aktau 2024",
    // t2: LaMia Flight 2933 30326; Jeju Air Flight 2216 20879; Asiana Airlines Flight 214 16809; China Eastern Airlines Flight 5735 16249; Lion Air Flight 610 15882; Ethiopian Airlines Flight 302 15762
    t2: "LaMia 2933|Chapecoense|LaMia, Jeju Air 2216|Jeju Air|Muan 2024, Asiana 214|Asiana Airlines 214|San Francisco 2013, China Eastern 5735|MU5735, Lion Air 610|Lion Air|JT610, Ethiopian 302|Ethiopian Airlines 302|ET302",
    // t3: Pakistan International Airlines Flight 8303 11036; Indonesia AirAsia Flight 8501 10089; Yeti Airlines Flight 691 10057; Voepass Flight 2283 8337; US-Bangla Airlines Flight 211 6965; TransAsia Airways Flight 235 5338
    t3: "PIA 8303|Karáčí 2020, AirAsia 8501|QZ8501|Indonesia AirAsia 8501, Yeti Airlines 691|Yeti 691|Pokhara 2023, Voepass 2283|Voepass, US-Bangla 211|Káthmándú 2018, TransAsia 235|TransAsia Airways 235|Tchaj-pej 2015",
    // t4: EgyptAir Flight 804 4994; Sriwijaya Air Flight 182 4666; Air India Express Flight 1344 3952; Aeroflot Flight 1492 3603; Air Algérie Flight 5017 2117; Saratov Airlines Flight 703 1426
    t4: "EgyptAir 804|MS804, Sriwijaya Air 182|Sriwijaya, Air India Express 1344|Kozhikode 2020, Aeroflot 1492|Šeremetěvo 2019, Air Algérie 5017|Air Algerie 5017, Saratov Airlines 703|Saratov 703"
  },
  {
    zadani: "Únosy, bomby a sestřelená letadla",
    // t1: D. B. Cooper 129037; Pan Am Flight 103 98294; Malaysia Airlines Flight 17 51623; Ethiopian Airlines Flight 961 40118; United Airlines Flight 93 39361; American Airlines Flight 11 35123
    t1: "D. B. Cooper|DB Cooper|Northwest 305, Lockerbie|Pan Am 103, MH17|Malaysia Airlines 17|MH 17, Ethiopian 961|Ethiopian Airlines 961|Komory 1996, United 93|United Airlines 93|UA 93|Shanksville, American Airlines 11|AA 11|AA11",
    // t2: Iran Air Flight 655 32558; Korean Air Lines Flight 007 31939; Air India Flight 182 26427; Entebbe raid 26155; American Airlines Flight 77 22585; United Airlines Flight 175 20798
    t2: "Iran Air 655|USS Vincennes, KAL 007|Korean Air Lines 007|KAL007, Air India 182|Kanishka, Entebbe|Air France 139|Operace Entebbe, American Airlines 77|AA 77|AA77|Pentagon, United 175|United Airlines 175|UA 175",
    // t3: Indian Airlines Flight 814 19550; Metrojet Flight 9268 12043; Dawson's Field hijackings 10819; Ukraine International Airlines Flight 752 10334; Air France Flight 8969 9746; Korean Air Flight 858 9579
    t3: "Indian Airlines 814|IC814|Kandahár 1999, Metrojet 9268|Kogalymavia|Sinaj 2015, Dawson's Field|Dawsons Field, PS752|Ukraine International 752|Teherán 2020, Air France 8969|Marseille 1994, Korean Air 858|KAL 858",
    // t4: Lufthansa Flight 181 7205; TWA Flight 847 6716; UTA Flight 772 5948; Itavia Flight 870 4204; Libyan Arab Airlines Flight 114 1845; Siberia Airlines Flight 1812 1699
    t4: "Lufthansa 181|Landshut|Mogadišo 1977, TWA 847, UTA 772|Ténéré, Itavia 870|Ustica, Libyan Arab Airlines 114|Libyan 114, Siberia Airlines 1812|Sibir 1812"
  },
  {
    zadani: "Zázračná přistání a nehody s přeživšími",
    // t1: Uruguayan Air Force Flight 571 77956; United Airlines Flight 232 71205; US Airways Flight 1549 67543; Gimli Glider 29471; Aloha Airlines Flight 243 18780; Air Transat Flight 236 16424
    t1: "Andy 1972|Uruguayan Air Force 571|Andes 1972|Zázrak v Andách|Alive, United 232|United Airlines 232|Sioux City, Zázrak na Hudsonu|US Airways 1549|Hudson|Sully|Sullenberger, Gimli Glider|Air Canada 143|Gimli, Aloha 243|Aloha Airlines 243, Air Transat 236|Azory 2001|Azores Glider",
    // t2: Southwest Airlines Flight 1380 15193; Delta Connection Flight 4819 13183; Qantas Flight 32 11032; British Airways Flight 5390 11009; British Airways Flight 38 9834
    t2: "Southwest 1380|Southwest Airlines 1380, Delta 4819|Delta Connection 4819|Endeavor 4819|Toronto 2025, Qantas 32|QF32, British Airways 5390|BA5390, British Airways 38|BA38|Heathrow 2008",
    // t3: LANSA Flight 508 9263; 2024 Haneda Airport runway collision 8249; Alaska Airlines Flight 1282 8157; Qantas Flight 72 7125; TACA Flight 110 6788; Air France Flight 358 6265
    t3: "LANSA 508|Juliane Koepcke|Koepcke, Haneda 2024|Japan Airlines 516|JAL 516, Alaska Airlines 1282|Alaska 1282|door plug, Qantas 72|QF72, TACA 110, Air France 358|Toronto 2005",
    // t4: Emirates Flight 521 6241; LOT Polish Airlines Flight 16 6050; Sichuan Airlines Flight 8633 4723; Ural Airlines Flight 178 1946; British Airways Flight 9 1005
    t4: "Emirates 521|Dubaj 2016, LOT 16|Varšava 2011|Okęcie 2011, Sichuan Airlines 8633|Sichuan 8633, Ural Airlines 178|Ural 178|kukuřičné pole, British Airways 9|BA9|Jakarta 1982|Galunggung"
  },
  {
    zadani: "Osobnosti, které zahynuly nebo zmizely při letu",
    // t1: Amelia Earhart 238132; John F. Kennedy Jr. 221496; Kobe Bryant 211575; John Denver 135177; Aaliyah 125239; Buddy Holly 84739
    t1: "Amelia Earhart|Earhartová|Earhart, John F. Kennedy Jr.|JFK Jr|John Kennedy mladší, Kobe Bryant|Kobe, John Denver, Aaliyah, Buddy Holly",
    // t2: Glenn Miller 78672; Jim Croce 70310; Stevie Ray Vaughan 66819; Yuri Gagarin 64410; Ricky Nelson 54508; Rocky Marciano 53944
    t2: "Glenn Miller, Jim Croce, Stevie Ray Vaughan|SRV, Jurij Gagarin|Gagarin, Ricky Nelson, Rocky Marciano",
    // t3: Patsy Cline 53150; Yevgeny Prigozhin 50131; Otis Redding 49314; Payne Stewart 29196; Dag Hammarskjöld 23356; Antoine de Saint-Exupéry 23316
    t3: "Patsy Cline, Jevgenij Prigožin|Prigožin|Prigozhin, Otis Redding, Payne Stewart, Dag Hammarskjöld|Hammarskjöld|Hammarskjold, Antoine de Saint-Exupéry|Saint-Exupéry|Exupéry",
    // t4: Roberto Clemente 22533; Lech Kaczyński 12750; Ebrahim Raisi 10821; Emiliano Sala 7675; Władysław Sikorski 5183; Milan Rastislav Štefánik 2150
    t4: "Roberto Clemente, Lech Kaczyński|Kaczyński|Kaczynski, Ebrahím Raísí|Raísí|Raisi, Emiliano Sala, Władysław Sikorski|Sikorski, Milan Rastislav Štefánik|Štefánik|Stefanik"
  },
  {
    zadani: "Letecké nehody s českou a československou stopou",
    // t1: JAT Flight 367 5057; Inex-Adria Aviopromet Flight 450 587
    t1: "Srbská Kamenice 1972|JAT 367|Vesna Vulović|Vulović, Suchdol 1975|Inex-Adria 450|Praha-Suchdol",
    // t2: ČSA Flight 540 442
    t2: "Damašek 1975|ČSA 540|CSA 540",
    // t3: ČSA Flight 523 418; Aeroflot Flight 141 369
    t3: "Gander 1967|ČSA 523|CSA 523, Praha 1973|Aeroflot 141|Ruzyně 1973",
    // t4: ČSA Flight 001 261
    t4: "Bratislava 1976|ČSA 001|CSA 001"
  }
];
