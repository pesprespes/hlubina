// Kategorie hry Hlubina.
// Každá kategorie má 4 úrovně vzácnosti:
//   1 = běžná (10 b), 2 = méně častá (35 b), 3 = vzácná (70 b), 4 = perla (100 b)
// Odpovědi oddělené čárkou, varianty (aliasy) jedné odpovědi oddělené svislítkem |
window.KATEGORIE = [
  {
    zadani: "Česká města (kromě Prahy)",
    t1: "Brno, Ostrava, Plzeň, Olomouc, Liberec",
    t2: "České Budějovice|Budějovice|Budějky, Hradec Králové|Hradec, Pardubice, Zlín, Jihlava, Karlovy Vary|Vary, Ústí nad Labem|Ústí, Kladno, Opava, Teplice, Most, Děčín, Frýdek-Místek|Frýdek Místek|Frýdek, Havířov, Karviná",
    t3: "Třebíč, Znojmo, Kolín, Tábor, Písek, Přerov, Prostějov, Jablonec nad Nisou|Jablonec, Mladá Boleslav|Boleslav, Cheb, Chomutov, Trutnov, Třinec, Kroměříž, Vsetín, Šumperk, Uherské Hradiště, Hodonín, Břeclav, Litoměřice, Příbram, Benešov, Beroun, Mělník, Kutná Hora, Chrudim, Náchod, Strakonice, Sokolov, Klatovy, Domažlice, Pelhřimov, Havlíčkův Brod, Žďár nad Sázavou|Žďár, Vyškov, Blansko, Mariánské Lázně, Český Krumlov|Krumlov, Jindřichův Hradec, Litomyšl, Nový Jičín, Jičín, Kopřivnice, Rožnov pod Radhoštěm|Rožnov, Valašské Meziříčí|Valmez",
    t4: "Telč, Slavonice, Loket, Štramberk, Mikulov, Valtice, Kašperské Hory, Jáchymov, Úštěk, Polička, Dačice, Volary, Vimperk, Prachatice, Horšovský Týn, Žatec, Rokycany, Hořice, Turnov, Semily, Frýdlant, Rumburk, Krnov, Bruntál, Jeseník, Zábřeh, Lipník nad Bečvou, Hranice, Bílovec, Frenštát pod Radhoštěm|Frenštát, Holešov, Luhačovice, Kyjov, Strážnice, Moravská Třebová, Svitavy, Vysoké Mýto, Ústí nad Orlicí, Lanškroun, Žamberk, Boskovice, Ivančice, Tišnov, Kuřim, Slavkov u Brna|Slavkov, Bystřice nad Pernštejnem, Nové Město na Moravě, Velké Meziříčí, Humpolec, Pacov, Sedlčany, Rakovník, Louny, Kadaň, Klášterec nad Ohří, Bílina, Varnsdorf, Nový Bor, Česká Lípa, Mnichovo Hradiště, Poděbrady, Nymburk, Čáslav, Kutná Hora"
  },
  {
    zadani: "Mořští živočichové",
    t1: "žralok, delfín, velryba, chobotnice, medúza",
    t2: "krab, humr, kosatka, rejnok, tuleň, mrož, mořský koník|koník, hvězdice|mořská hvězdice, tuňák, treska, sleď, sardinka|sardinky, kreveta|krevety, ústřice, slávka|mušle, mořská želva|želva, lachtan, vorvaň, plejtvák, losos",
    t3: "murena, platýs, mečoun, makrela, ďas, sépie, kalmar|kalmár, krakatice, mořský ježek|ježovka, sasanka|mořská sasanka, korál, narval, běluga, kapustňák, kril|krill, sumýš|mořská okurka, rak poustevník|poustevníček|krab poustevník, barakuda, rejnok manta|manta, klaun|klaun očkatý|nemo, kladivoun|žralok kladivoun, kambala, ančovička|ančovičky, langusta, korýš",
    t4: "loděnka|nautilus, lilijice, kopinatec, čtverzubec, latimérie, měsíčník|mola mola|mola, sviňucha, dugong, ďasovec, perlotvorka, hřebenatka, žralok obrovský, žralok velrybí, plejtvák obrovský, mečoun obecný, mořský drak, perutýn"
  },
  {
    zadani: "Ovoce",
    t1: "jablko|jablka, banán|banány, hruška|hrušky, jahoda|jahody, pomeranč|pomeranče",
    t2: "třešeň|třešně, višeň|višně, švestka|švestky, meruňka|meruňky, broskev|broskve, malina|maliny, borůvka|borůvky, hroznové víno|hrozny|víno, citron|citrón, mandarinka, ananas, meloun|vodní meloun, kiwi, mango, rybíz, angrešt, ostružina|ostružiny, grep|grapefruit",
    t3: "kokos|kokosový ořech, granátové jablko|granátové jablko, avokádo, papája, limetka, nektarinka, kdoule, fík|fíky, datle, liči, marakuja|maracuja, mirabelka|mirabelky, rybíz černý|černý rybíz, brusinka|brusinky, klikva, kustovnice|goji, aronie, rakytník, ryngle|renklóda, pomelo, kumquat, karambola, persimon|kaki|tomel, žlutý meloun|cukrový meloun, ananasový meloun",
    t4: "durian, rambutan, pitaya|dračí ovoce|pitahaya, mangostana|mangostan, kiwano, čerimoja|cherimoya, guava|kvajáva, mišpule, jeřabina|jeřáb, oskeruše, dřín|dřínky, mochyně|physalis, feijoa, salak|hadí ovoce, longan, tamarind, jabuticaba, nashi|nashi hruška, mirabelka, kanistel, sapodila, pepino, jackfruit|chlebovník, chlebovník, morušky|moruše, josta, kamčatská borůvka|zimolez"
  },
  {
    zadani: "Zelenina",
    t1: "mrkev, brambora|brambory, rajče|rajčata, okurka|okurky, cibule, paprika",
    t2: "salát|hlávkový salát, zelí, květák, brokolice, česnek, ředkvička|ředkvičky, petržel, celer, hrášek|hrách, fazole|fazolky, kukuřice, cuketa, dýně, kedluben|kedlubna, pórek, špenát",
    t3: "lilek|baklažán, růžičková kapusta|kapusta, červená řepa|řepa, chřest, pastinák, tuřín, kadeřávek|kale, rukola, polníček, čekanka, batát|sladký brambor, topinambur, čínské zelí|pekingské zelí, pak choi|pak choy|bok choy, fenykl, artyčok, ředkev, křen, šalotka, jarní cibulka, mangold, patizon, okra|ibišek jedlý",
    t4: "kořenová petržel, černý kořen|hadí mord, kerblík, štírovník, jakon|yacón, maniok|kasava|cassava, kolrabi, romanesco, kardy, lociky|locika, mizuna, šrucha|portulák, rebarbora, puntarelle, chayote|čajota, taro, kořenný celer|celer bulvový, vodnice, rajčata cherry|cherry rajčata, salátová čekanka, endivie, radicchio, tykev, momordika"
  },
  {
    zadani: "Evropské státy",
    t1: "Německo, Slovensko, Rakousko, Polsko, Francie, Itálie",
    t2: "Španělsko, Velká Británie|Británie|Anglie|Spojené království, Maďarsko, Chorvatsko, Řecko, Nizozemsko|Holandsko, Belgie, Švýcarsko, Švédsko, Norsko, Dánsko, Finsko, Portugalsko, Rusko, Ukrajina, Irsko",
    t3: "Rumunsko, Bulharsko, Slovinsko, Srbsko, Island, Estonsko, Lotyšsko, Litva, Bělorusko, Lucembursko, Černá Hora, Albánie, Bosna a Hercegovina|Bosna, Severní Makedonie|Makedonie, Moldavsko, Malta, Kypr, Monako",
    t4: "Lichtenštejnsko, Andorra, San Marino, Vatikán, Kosovo, Gruzie, Arménie, Ázerbájdžán, Turecko, Kazachstán, Faerské ostrovy, Gibraltar"
  },
  {
    zadani: "Česká jídla",
    t1: "svíčková, guláš, řízek|smažený řízek, knedlíky|knedlík, vepřo knedlo zelo|vepřo-knedlo-zelo|vepřová s knedlíkem a zelím",
    t2: "smažák|smažený sýr, bramboráky|bramborák, kulajda, česnečka|česneková polévka, ovocné knedlíky|švestkové knedlíky|meruňkové knedlíky, buchty, koláče|koláč, rajská|rajská omáčka, dršťková|dršťková polévka, chlebíčky|chlebíček, utopenci|utopenec, nakládaný hermelín|hermelín, kachna|pečená kachna, palačinky, bramborový salát, segedín|segedínský guláš, zelňačka, svíčková na smetaně",
    t3: "koprovka|koprová omáčka, španělský ptáček|španělští ptáčci, sekaná, bramborové šišky|šišky s mákem, kynuté knedlíky, škubánky, žemlovka, buchtičky se šodó|buchtičky, lívance, vdolky, frgály|frgál, trdelník, tvarohové knedlíky, houbový kuba|kuba, kapr|smažený kapr, vánočka, mazanec, štrúdl|jablečný závin, kyselo, zelňačka, kroupy, kapustňáky",
    t4: "pučálka, chlupaté knedlíky, halušky, vepřová pečeně, hovězí na houbách, cmunda|bramborák po kaplicku, jidáše, sýrová kulajda, smetanová kyselice, krkonošské kyselo, pražská šunka, olomoucké tvarůžky|tvarůžky, hořické trubičky, karlovarské oplatky|lázeňské oplatky, pardubický perník, valašský frgál, kubánek, šoulet, černý kuba, vepřové koleno|koleno, moravský vrabec|vrabec, francouzské brambory, bramborové placky, hubník, lokše, škvarkové placky"
  },
  {
    zadani: "Psí plemena",
    t1: "labrador|labradorský retrívr, německý ovčák|vlčák, jezevčík, čivava, pudl",
    t2: "zlatý retrívr|golden retrívr|retrívr, husky|sibiřský husky, buldoček|francouzský buldoček, mops, bígl|beagle, border kolie|border collie, dalmatin, rotvajler, doga|německá doga, bernský salašník|bernský, yorkšír|yorkshirský teriér, kokršpaněl|kokr, boxer, dobrman, kolie",
    t3: "šiba inu|shiba inu, akita, bišonek|bichon, maltézák|maltézský psík, shih-tzu|šicu, jack russell|jack russell teriér, westík|west highland white teriér, knírač, chrt, vipet|whippet, svatobernardýn|bernardýn, novofundlanďan, malamut, samojed, corgi|welsh corgi, pinč, bulteriér, stafford|staffordšírský bulteriér, sheltie|šeltie, kavalír|kavalír king charles španěl, australský ovčák|aussie, ridgeback|rhodéský ridgeback, chodský pes|chodský",
    t4: "pražský krysařík|krysařík, český fousek|fousek, český teriér, československý vlčák, basenži, saluki, afgánský chrt, irský vlkodav, puli, komondor, kuvasz, leonberger, xoloitzcuintle|mexický naháč, čínský chocholatý pes, shar-pei|šarpej, čau-čau, briard, beauceron, nova scotia retrívr|toller, lagotto, vizsla|maďarský ohař, výmarský ohař, bedlington teriér, dandie dinmont teriér, papillon|motýlek, lhasa apso, kooikerhondje, slovenský čuvač|čuvač, tatranský čuvač"
  },
  {
    zadani: "Hudební nástroje",
    t1: "kytara, klavír|piano, housle, bubny|buben, flétna",
    t2: "trumpeta|trubka, saxofon, violoncello|cello, kontrabas, harfa, varhany, klarinet, akordeon|harmonika|tahací harmonika, ukulele, baskytara|basa, foukací harmonika|foukačka, xylofon, viola, pozoun, triangl",
    t3: "hoboj, fagot, lesní roh, tuba, cembalo, mandolína, banjo|bendžo, činely, tympány, zobcová flétna, příčná flétna, syntezátor|synťák, kastaněty, tamburína, marimba, vibrafon, bonga, djembe, didgeridoo, dudy, cimbál, citera, loutna, lyra",
    t4: "theremin|terminvox, sitár, kalimba, hang|handpan, šalmaj, cink, niněra|kolovrátek|lyra s kolečkem, okarína, kazoo, varhanní pozitiv, celesta, glockenspiel|zvonkohra, fujara, koncovka, gajdy, oud, balalajka, bouzouki, koto, šamisen, erhu, steel drum|ocelový buben, tabla, cajón|kachon, waterphone, melodika, harmonium, kontrafagot, anglický roh, basklarinet, sarusofon, ozvěnová flétna"
  },
  {
    zadani: "Sporty",
    t1: "fotbal, hokej|lední hokej, tenis, basketbal, volejbal",
    t2: "házená, florbal, plavání, běh|atletika, lyžování, cyklistika, golf, box, baseball, rugby|ragby, badminton, stolní tenis|ping pong|pingpong, šachy, judo, karate, gymnastika, formule 1|formule",
    t3: "vodní pólo, šerm, veslování, kanoistika|vodní slalom, biatlon, curling, skoky na lyžích, krasobruslení, rychlobruslení, bob, skeleton, saně, triatlon, lezení|horolezectví|bouldering, kriket, americký fotbal, squash, nohejbal, softbal, lakros, šipky, snooker|kulečník, jachting, surfování|surfing, skateboarding, kickbox|kickboxing, MMA, zápas|řeckořímský zápas, vzpírání, lukostřelba, sportovní střelba",
    t4: "kolová, korfbal, sepak takraw, hurling, gaelský fotbal, pétanque|petang, kuželky, bowling, pelota|baskická pelota, ringo, frisbee|ultimate frisbee, discgolf, kabaddi, polo, buzkaši, orientační běh, skialpinismus, sjezd na divoké vodě|rafting, kiting|kitesurfing, plachtění, parašutismus, motocross|motokros, ploché dráhy|plochá dráha, sportovní lezení, pádlování|paddleboard, quidditch, famfrpál, šachboxing|chessboxing, bandy, ringette, cyklokros, skicross, snowboarding|snowboard"
  },
  {
    zadani: "Barvy a odstíny",
    t1: "červená, modrá, zelená, žlutá, černá, bílá",
    t2: "oranžová, fialová, růžová, hnědá, šedá|šedivá, béžová, zlatá, stříbrná, tyrkysová, světle modrá|tmavě modrá",
    t3: "bordó|vínová, khaki, okrová, azurová, purpurová, karmínová, smaragdová, olivová, levandulová, lila, tyrkys, mátová, korálová, lososová, krémová, slonovinová, grafitová, antracitová, terakota|terakotová, pastelová, neonová, petrolejová, ultramarín|ultramarínová, indigo|indigová",
    t4: "magenta, kobaltová, rumělková, ebenová, šafránová, sépiová|sépie, umbra|umbrová, siena, cihlová, šeříková, fuchsiová, mahagonová, jantarová, champagne|šampaňská, tyrská purpura, perlová, chartreuse, taupe, burgundská, pruská modř|pruská modrá, kaštanová, myší šeď, pískovcová, měděná, bronzová, rezavá"
  },
  {
    zadani: "Povolání",
    t1: "učitel|učitelka, lékař|doktor|doktorka, hasič, policista|policajt, kuchař|kuchařka, prodavač|prodavačka",
    t2: "programátor|ajťák, zedník, řidič, právník, zdravotní sestra|sestřička|zdravotník, pilot, kadeřník|kadeřnice, elektrikář, instalatér, truhlář, zubař, účetní, číšník|servírka, architekt, voják, novinář, herec|herečka, zpěvák|zpěvačka, kominík, zahradník",
    t3: "pekař, řezník, cukrář, farmář|zemědělec, veterinář, lékárník, psycholog, sociální pracovník, knihovník|knihovnice, archeolog, astronaut, hasič, malíř, sochař, fotograf, kameraman, režisér, zámečník, svářeč, tesař, pokrývač, klempíř, švadlena, krejčí, hodinář, optik, notář, soudce, exekutor, makléř, bankéř, tlumočník|překladatel, průvodce, barman, baristka|barista, letuška|stevard",
    t4: "kovář, bednář, kolář, sklář, hrnčíř|keramik, puškař, zvonař, varhaník, ladič pianin|ladič, kaskadér, sommeliér|someliér, degustátor, balzamovač, hrobník, kartograf, glaciolog, vulkanolog, entomolog, ornitolog, paleontolog, restaurátor, kurátor, notář, ombudsman, lodivod, pyrotechnik, krotitel, chovatel, včelař, rybníkář, myslivec|lesník, horník, dispečer, kurýr, pošťák|listonoš, popelář, uklízečka, sanitář, porodní asistentka|porodní bába, logoped, ergoterapeut, aktuár, auditor"
  },
  {
    zadani: "Ptáci žijící v Česku",
    t1: "vrabec, sýkora|sýkorka, kos, holub, vrána",
    t2: "čáp, labuť, kachna|divoká kachna|kachna divoká, straka, sojka, datel, strakapoud, káně, sokol, sova, kukačka, vlaštovka, rorýs, špaček, drozd, červenka, pěnkava, havran, slavík, bažant",
    t3: "konipas, brhlík, šoupálek, střízlík, králíček, mlynařík, hýl, stehlík, čížek, zvonek, dlask, žluna, žluva, dudek, ledňáček, skřivan, koroptev, křepelka, čejka, volavka, kormorán, racek, poštolka, krahujec, jestřáb, orel|orel mořský, výr, puštík, sýček, kalous, lyska, potápka, ťuhýk, rehek, lejsek, pěnice",
    t4: "skorec, moudivláček, sedmihlásek, bramborníček, linduška, budníček, rákosník, cvrčilka, strnad, chocholouš, hrdlička, holub hřivnáč|hřivnáč, holub doupňák, dytík, bukáček, bukač, bekasina, sluka, kulík, jespák, pisík, rybák, tetřev, tetřívek, jeřábek, chřástal, chřástal polní, mandelík, krutihlav, strakapoud prostřední, datlík, luňák, včelojed, moták, orlovec, raroh, ostříž, kavka, krkavec, ořešník, křivka, brkoslav, zvonohlík, kos horský"
  },
  {
    zadani: "Stromy",
    t1: "dub, buk, bříza, smrk, borovice",
    t2: "javor, lípa, jedle, modřín, kaštan|jírovec, topol, vrba, jasan, olše, habr, jabloň, třešeň, ořešák|vlašský ořech, akát|trnovník, jeřáb",
    t3: "jilm, platan, tis, cedr, cypřiš, sekvoj|sekvojovec, magnólie|magnolie, gingko|jinan, douglaska, jalovec, osika, tisovec, kaštanovník|jedlý kaštan, hrušeň, švestka|slivoň, morušovník|moruše, palma, baobab, eukalyptus, olivovník|oliva, fíkovník",
    t4: "liliovník|tulipánovník, metasekvoje, blahovičník, kaki|tomel, katalpa, pavlovnie, zerav|túje|thuje, cesmína, mukyně, oskeruše, střemcha, dřín, klen, mléč, babyka, jilm vaz|vaz, mahagon, eben, teak, balza, dračinec|dračí strom, mangrovník|mangrovy, kokosovník, cedr libanonský, borovice limba|limba, kleč, borovice osinatá, sumach|škumpa, pajasan, zelkova"
  },
  {
    zadani: "Chemické prvky",
    t1: "kyslík, vodík, uhlík, železo, zlato",
    t2: "dusík, stříbro, měď, hliník, helium, sodík, draslík, vápník, chlor, olovo, rtuť, síra, uran, cín, zinek, fosfor, křemík, neon",
    t3: "hořčík, titan, nikl, chrom, kobalt, mangan, platina, lithium, fluor, jod, brom, argon, baryum, wolfram, radium, plutonium, arsen, bor, berylium, cesium, radon, xenon, krypton, stroncium",
    t4: "vanad, skandium, gallium, germanium, selen, rubidium, yttrium, zirkonium, niob, molybden, technecium, ruthenium, rhodium, palladium, kadmium, indium, antimon, tellur, lanthan, cer, praseodym, neodym, promethium, samarium, europium, gadolinium, terbium, dysprosium, holmium, erbium, thulium, ytterbium, lutecium, hafnium, tantal, rhenium, osmium, iridium, thallium, bismut, polonium, astat, francium, aktinium, thorium, protaktinium, neptunium, americium, curium, berkelium, kalifornium, einsteinium, fermium, mendelevium, nobelium, lawrencium, rutherfordium, dubnium, seaborgium, bohrium, hassium, meitnerium, darmstadtium, roentgenium, kopernicium, nihonium, flerovium, moscovium, livermorium, tennessin, oganesson"
  },
  {
    zadani: "Tělesa sluneční soustavy",
    t1: "Země, Mars, Jupiter, Slunce, Měsíc",
    t2: "Venuše, Saturn, Merkur, Uran, Neptun, Pluto",
    t3: "Io, Europa, Ganymed, Callisto|Kallisto, Titan, Enceladus, Phobos|Fobos, Deimos, Ceres, Triton, Charon, Halleyova kometa|Halley",
    t4: "Eris, Haumea, Makemake, Sedna, Vesta, Pallas, Juno, Hygiea, Mimas, Rhea, Dione, Tethys, Iapetus, Hyperion, Phoebe, Miranda, Ariel, Umbriel, Titania, Oberon, Nereida, Amalthea, Arrokoth, Bennu, Ryugu, Apophis, Quaoar, Gonggong, Orcus, Hale-Bopp|Hale Bopp, Šumaker-Levy|Shoemaker-Levy, Čurjumov-Gerasimenko, Oumuamua"
  },
  {
    zadani: "Čeští spisovatelé a básníci",
    t1: "Karel Čapek|Čapek, Božena Němcová|Němcová, Jaroslav Hašek|Hašek, Karel Hynek Mácha|Mácha, Franz Kafka|Kafka",
    t2: "Milan Kundera|Kundera, Bohumil Hrabal|Hrabal, Jan Neruda|Neruda, Karel Jaromír Erben|Erben, Alois Jirásek|Jirásek, Jaroslav Seifert|Seifert, Václav Havel|Havel, Josef Škvorecký|Škvorecký, Jan Werich|Werich, Zdeněk Svěrák|Svěrák, Arnošt Lustig|Lustig, Jiří Wolker|Wolker, Vítězslav Nezval|Nezval",
    t3: "Josef Čapek, Ota Pavel, Ladislav Fuks|Fuks, Vladimír Holan|Holan, Jaroslav Vrchlický|Vrchlický, Svatopluk Čech, Petr Bezruč|Bezruč, Josef Kajetán Tyl|Tyl, Karel Havlíček Borovský|Havlíček|Borovský, Jan Amos Komenský|Komenský, Vladislav Vančura|Vančura, Ivan Olbracht|Olbracht, Karel Poláček|Poláček, Eduard Petiška|Petiška, Jaroslav Foglar|Foglar, Michal Viewegh|Viewegh, Patrik Hartl|Hartl, Alena Mornštajnová|Mornštajnová, Radka Denemarková|Denemarková, Jiří Kolář, Jan Skácel|Skácel, Ludvík Vaculík|Vaculík, Pavel Kohout|Kohout, Egon Bondy|Bondy",
    t4: "Jakub Deml|Deml, Richard Weiner|Weiner, Jiří Weil|Weil, Jan Zábrana|Zábrana, Ivan Wernisch|Wernisch, Bohuslav Reynek|Reynek, Jiří Orten|Orten, František Halas|Halas, Konstantin Biebl|Biebl, Otokar Březina|Březina, Julius Zeyer|Zeyer, Vítězslav Hálek|Hálek, Karolina Světlá|Světlá, Magdalena Dobromila Rettigová|Rettigová, Jan Kollár|Kollár, Ivan Diviš|Diviš, Věra Linhartová|Linhartová, Daniela Hodrová|Hodrová, Jáchym Topol|Topol, Petra Hůlová|Hůlová, Emil Hakl|Hakl, Jaroslav Rudiš|Rudiš, Kateřina Tučková|Tučková, Bianca Bellová|Bellová, Ludvík Souček|Souček, Ondřej Neff|Neff, Josef Nesvadba|Nesvadba, Vladimír Páral|Páral, Jan Procházka|Procházka, Zdeněk Jirotka|Jirotka, Bohumila Grögerová"
  },
  {
    zadani: "České řeky",
    t1: "Vltava, Labe, Morava, Odra",
    t2: "Dyje, Ohře, Sázava, Berounka, Jizera, Svratka, Otava, Lužnice, Bečva, Opava, Ostravice, Svitava, Jihlava, Malše",
    t3: "Orlice|Divoká Orlice|Tichá Orlice, Úpa, Metuje, Ploučnice, Kamenice, Mže, Radbuza, Úhlava, Úslava, Chrudimka, Doubrava, Cidlina, Mrlina, Výrovka, Želivka, Oslava, Rokytná, Haná, Moravice, Olše, Lučina, Bílina, Blanice, Volyňka, Nežárka, Teplá",
    t4: "Kocába, Litavka, Klabava, Střela, Liboc, Lomnice, Skalice, Smutná, Blšanka, Chomutovka, Křinice, Mandava, Smědá, Lužická Nisa|Nisa, Kamenice, Desná, Bystřice, Oskava, Romže, Třebůvka, Loučná, Novohradka, Bobrava, Litava, Kyjovka, Dřevnice, Rožnovská Bečva, Vsetínská Bečva, Jičínka, Lubina, Botič, Rokytka, Šárecký potok"
  },
  {
    zadani: "Značky aut",
    t1: "Škoda, BMW, Audi, Mercedes|Mercedes-Benz, Volkswagen|VW, Toyota",
    t2: "Ford, Opel, Peugeot, Renault, Hyundai, Kia, Fiat, Honda, Mazda, Tesla, Ferrari, Porsche, Volvo, Seat|Cupra, Dacia, Citroën|Citroen, Nissan, Suzuki",
    t3: "Lamborghini, Bugatti, Maserati, Alfa Romeo, Jaguar, Land Rover|Range Rover, Mini, Smart, Subaru, Mitsubishi, Lexus, Jeep, Chevrolet, Dodge, Cadillac, Bentley, Rolls-Royce|Rolls Royce, Aston Martin, McLaren, Tatra, Lada, Trabant, Chrysler, BYD, Polestar, Lancia, DS",
    t4: "Koenigsegg, Pagani, Lotus, Rimac, Genesis, Infiniti, Acura, Buick, Lincoln, GMC, Saab, Daewoo, Rover, Wartburg, Moskvič, Velorex, Praga, Aero, Jawa, Walter, Wikov, Laurin & Klement|Laurin a Klement, Zastava|Yugo, Dacia, MG, Geely, Nio, Xpeng, Lucid, Rivian, Fisker, Iveco, Hummer, SsangYong|KGM, Isuzu, Daihatsu, Proton, Tata, Mahindra, Trabant, Pontiac, Plymouth, Oldsmobile, DeLorean, Abarth, Alpine, Morgan, Caterham, Spyker"
  },
  {
    zadani: "Koření a bylinky",
    t1: "pepř, sůl, paprika, skořice, bazalka",
    t2: "oregano, majoránka, kmín, tymián, rozmarýn, petrželka, pažitka, kopr, česnek, zázvor, muškátový oříšek|muškátový květ, hřebíček, nové koření, bobkový list, chilli|chili, kari|curry, vanilka, máta",
    t3: "kurkuma, koriandr, šafrán, kardamom, badyán|anýz hvězdicový, anýz, fenykl, saturejka, estragon, šalvěj, meduňka, libeček|maggi, jalovec, pískavice, římský kmín|kumin, sumak, kerblík, medvědí česnek, celerová nať, garam masala, chilli vločky",
    t4: "asafoetida|ločidlo, galgán, citronová tráva, kafírová limetka|kafírové listy, ajowan, nigella|černucha, mahaleb, rajské zrno, kubéba, dlouhý pepř, sečuánský pepř, růžový pepř, za'atar|zatar, ras el hanout, berbere, harissa, yzop, routa, mateřídouška, bedrník, šrucha, perila|shiso, lékořice, puškvorec, angelika|andělika, kozlík, pelyněk, bazalka thajská, epazote"
  },
  {
    zadani: "Věci v kuchyni",
    t1: "lednička|lednice, sporák, hrnec, pánev, nůž, talíř",
    t2: "lžíce|lžička, vidlička, mikrovlnka|mikrovlnná trouba, trouba, myčka, rychlovarná konvice|konvice, toustovač, hrnek, sklenice|sklenička, prkénko, vařečka, naběračka, struhadlo, cedník, mixér, odpadkový koš|koš, utěrka, dřez, kávovar, mrazák",
    t3: "šlehač|šlehací metla|metla, ponorný mixér, robot|kuchyňský robot, váha|kuchyňská váha, škrabka, otvírák|otvírák na konzervy, vývrtka, lis na česnek, váleček, mísa, plech, forma|dortová forma, sítko, tlakový hrnec, wok, odšťavňovač, vykrajovátka, chňapka, zástěra, kořenka|koření, utěrka, digestoř, cukřenka, slánka, pepřenka, rendlík, kastrol, struhadlo",
    t4: "mandolína|kráječ, hmoždíř, paličkovač|palička na maso, cedník na čaj|sítko na čaj, kolečko na pizzu, dřevěné špejle|špejle, trychtýř, zavařovačka, pekáč, římský hrnec|římský hrnec, fritéza, horkovzdušná fritéza, pomalý hrnec, sous-vide, francouzský lis|french press, moka konvička|moka, termoska, odkapávač, linka|kuchyňská linka, kredenc, spíž, cukrářský sáček|cukrářská stříkačka, stěrka, cedník, struhadlo na sýr, nůžky na drůbež, ocílka, brousek, mlýnek|mlýnek na maso, kráječ na vejce, stojan na nože, magnetická lišta"
  },
  {
    zadani: "Pražské čtvrti",
    t1: "Žižkov, Vinohrady, Smíchov, Karlín, Staré Město",
    t2: "Malá Strana, Nové Město, Holešovice, Dejvice, Nusle, Vršovice, Libeň, Hradčany, Josefov, Vyšehrad, Chodov, Stodůlky, Černý Most, Letňany, Strašnice, Modřany, Bubeneč",
    t3: "Břevnov, Střešovice, Podolí, Braník, Krč, Michle, Pankrác, Háje, Barrandov, Řepy, Zličín, Prosek, Kobylisy, Bohnice, Troja, Vysočany, Hloubětín, Kbely, Petrovice, Záběhlice, Hostivař, Radlice, Košíře, Motol, Liboc, Ruzyně, Suchdol, Ďáblice, Čimice, Spořilov, Lhotka, Kamýk, Komořany",
    t4: "Lysolaje, Nebušice, Přední Kopanina, Řeporyje, Zbraslav, Lipence, Lochkov, Velká Chuchle|Chuchle, Slivenec, Dolní Chabry, Březiněves, Satalice, Vinoř, Klánovice, Koloděje, Běchovice, Dubeč, Uhříněves, Kolovraty, Benice, Křeslice, Šeberov, Kunratice, Libuš, Písnice, Točná, Cholupice, Lahovice, Malá Chuchle, Hodkovičky, Dolní Měcholupy, Štěrboholy, Horní Počernice, Čakovice, Miškovice, Třeboradice, Kyje, Hrdlořezy, Jinonice, Butovice, Hlubočepy"
  },
  {
    zadani: "Pečivo a sladké pečení",
    t1: "rohlík, chleba|chléb, houska, koláč|koláče, dort",
    t2: "bageta, croissant|kruasán|loupák, buchta|buchty, vánočka, bábovka, perník, kobliha|koblihy|donut, štrúdl|závin, muffin, šnek|šneky, veka, toustový chléb|toust, makovec, mazanec",
    t3: "věneček|věnečky, větrník, laskonka, kremrole, špička, rakvička, indiánek, šáteček, pletýnka, dalamánek, kaiserka, bagel, preclík|preclíky, ciabatta, focaccia, brioška, tiramisu, cheesecake, sachr|sachrův dort, linecké, vanilkové rohlíčky, brownies|brownie, makronky|macarons, sušenky, palačinky, vafle",
    t4: "pařížský dort|pařížák, punčový řez|punčák, marlenka, medovník, rožky, svatební koláčky|frgály, hořické trubičky, lázeňské oplatky, štola|vánoční štola, pandoro, panettone, pastéis de nata, baklava, cannoli, éclair|eklér, profiterolky, kouign-amann, pain au chocolat, stroopwafle, churros, langoš, trdelník, žitný chléb, kváskový chléb|kváskový, pumpernickel, šumava|chleba šumava, knackebrot, dýňový chléb, sodový chléb, pita, naan, tortilla, lavaš, chapati"
  },
  {
    zadani: "Řečtí bohové a hrdinové",
    t1: "Zeus, Héraklés|Herkules|Herakles, Poseidón|Poseidon, Afrodíté|Afrodita, Hádés|Hades",
    t2: "Athéna|Athena, Apollón|Apollon, Arés|Ares, Hermés|Hermes, Héra|Hera, Artemis, Dionýsos|Dionýsos|Dionysos, Achilleus|Achilles, Odysseus, Perseus, Théseus|Theseus, Kronos, Gaia",
    t3: "Héfaistos|Hefaistos, Démétér|Demeter, Persefona|Persefoné, Hestia, Eros, Níké|Nike, Prométheus|Prometheus, Atlas, Iásón|Jason, Orfeus, Pan, Uranos, Rhea, Hélios|Helios, Seléné|Selene, Éós|Eos, Medúsa|Medusa, Pandora, Narkissos|Narcis, Ikaros, Daidalos, Agamemnón|Agamemnon, Hektór|Hektor, Paris, Helena|Helena Trójská",
    t4: "Hypnos, Thanatos, Nyx, Erebos, Chaos, Tyché, Nemesis, Hekaté|Hekate, Iris, Morfeus, Asklépios|Asklepios, Hébé, Ganymédés, Eileithyia, Mnémosyné, Themis, Kalliopé, Klio, Erató, Euterpé, Melpomené, Polyhymnia, Terpsichoré, Thaleia, Úranie, Hyperion, Kóios, Krios, Iapetos, Ókeanos, Tethys, Bellerofontés, Atalanta, Ariadna, Faethón, Charón, Kerberos, Tántalos, Sísyfos|Sisyfos, Midás, Kadmos"
  },
  {
    zadani: "Fotbalové kluby v Česku",
    t1: "Sparta|Sparta Praha, Slavia|Slavia Praha, Plzeň|Viktoria Plzeň, Baník|Baník Ostrava",
    t2: "Bohemka|Bohemians|Bohemians Praha, Sigma|Sigma Olomouc, Zbrojovka|Zbrojovka Brno, Liberec|Slovan Liberec, Jablonec, Mladá Boleslav, Slovácko, Teplice, Hradec|Hradec Králové, Pardubice, Zlín|Tescoma Zlín",
    t3: "Dukla|Dukla Praha, Karviná, Jihlava|Vysočina Jihlava, Budějovice|Dynamo České Budějovice|Dynamo, Příbram, Táborsko, Opava, Teplice, Ústí|Ústí nad Labem, Viktoria Žižkov|Žižkov, Prostějov, Chrudim, Líšeň, Vyškov, Varnsdorf",
    t4: "Kladno, Most|Baník Most, Blšany, Drnovice, Třinec, Frýdek-Místek|Frýdek, Zbraslav, Admira, Loko Vltavín|Vltavín, Viktoria Otrokovice|Otrokovice, Sokolov, Chomutov, Kroměříž, Uherský Brod, Hlučín, Velké Meziříčí, Benešov, Písek, Králův Dvůr, Vlašim, Slavoj Vyšehrad|Vyšehrad, Motorlet, Meteor"
  },
  {
    zadani: "Druhy sýrů",
    t1: "eidam, gouda, hermelín, niva, mozzarella",
    t2: "parmazán, ementál, čedar|cheddar, tvarůžky|olomoucké tvarůžky, cottage, lučina, žervé|žervé, brie, camembert|kamembert, feta|balkánský sýr, mascarpone, tavený sýr, ricotta, uzený sýr|uzenáč, korbáčik|korbáčiky",
    t3: "gorgonzola, roquefort, halloumi|grilovací sýr, pecorino, grana padano, manchego, gruyère|gruyere, raclette, tilsit|tylžský, maasdam, leerdammer, bryndza, oštiepok|oštěpek, parenica, pivní sýr, romadur, abertam, blaťácké zlato, kozí sýr, provolone, burrata, ricotta, stilton",
    t4: "comté, beaufort, reblochon, munster, époisses, appenzeller, emmentaler, taleggio, fontina, scamorza, asiago, castello, havarti, jarlsberg, gjetost|brunost, paneer, queso fresco, mimolette, livarot, vacherin, tête de moine, sbrinz, caciocavallo, stracciatella, casu marzu, pule, sirene, kashkaval, olomoucké syrečky|syrečky, jihočeská niva"
  },
  {
    zadani: "Tance",
    t1: "valčík, polka, tango, salsa, disko|diskotanec",
    t2: "cha-cha|čača|cha cha, rumba, samba, jive|džajv, foxtrot, quickstep|kvikstep, breakdance|break, hip hop|hiphop, balet, step, twist, rokenrol|rock and roll|rock'n'roll, zumba, bachata",
    t3: "paso doble, flamenco, kankán, charleston, lindy hop, swing, tvist, polonéza, menuet, mazurka, kizomba, merengue, irský tanec, krakowiak, čardáš, sirtaki, vogue|voguing, twerk, moonwalk, belly dance|břišní tanec, pole dance",
    t4: "verbuňk, skočná, furiant, sousedská, odzemek, mateník, kolo, hora, tarantela, bolero, fandango, sardana, jota, krump, popping, locking, tutting, house dance, waacking, shuffle, jumpstyle, contemporary|současný tanec, butó|butoh, kathak, bharatanátjam, haka, hula, capoeira, kozáček|hopak, kalinka, slowfox, Vídeňský valčík|vídeňský valčík"
  },
  {
    zadani: "Nářadí a nástroje",
    t1: "kladivo, šroubovák, pila, vrtačka, kleště",
    t2: "klíč|maticový klíč|francouzský klíč, metr|svinovací metr, vodováha, sekera, lopata, hrábě, nůžky, pilník, dláto, kartáč, štětec, pájka|páječka, šroubovák aku|aku šroubovák, bruska|úhlová bruska|flexa",
    t3: "hoblík, rašple, pilka na železo, svěrka|svěrák, ponk|pracovní stůl, nýtovačka, sponkovačka, šuplera|posuvné měřítko, úhelník, olovnice, krumpáč, rýč, motyka, hrabičky, sekáč, hasák, imbus|imbusový klíč, torx, ráčna, momentový klíč, přímočará pila|přímočarka, kotoučová pila|okružní pila, frézka, pistole na silikon|vytlačovací pistole",
    t4: "teslice, struhák, kosíř, palice, perlík, palička, kovadlina, výheň, závitník, závitová čelist, výstružník, důlčík, rýsovací jehla, kružidlo, mikrometr, hrotový pilník, kolíkovačka, kozlík, truhlářská svěrka, svorka, štípačky, odizolovací kleště, lisovací kleště, multimetr, zkoušečka, bourací kladivo, sbíječka, kladivo zednické, fanka, hladítko, zubová stěrka, kelnice|zednická lžíce, šňůra zednická, vodní váha, laserová vodováha"
  },
  {
    zadani: "Části lidského těla",
    t1: "ruka, noha, hlava, oko|oči, nos, ucho",
    t2: "koleno, loket, rameno, prst, palec, krk, záda, břicho, srdce, plíce, játra, ledviny|ledvina, mozek, žaludek, kůže, vlasy, zuby|zub, jazyk, rty|ret",
    t3: "slezina, slinivka|slinivka břišní, žlučník, kotník, zápěstí, lýtko, stehno, hýždě|zadek, pupek, obočí, řasy, nehet, chodidlo, pata, dlaň, klíční kost|klíček, lopatka, žebro|žebra, páteř, pánev, lebka, čelist, dásně, mandle, hrtan, průdušnice, jícen, tlusté střevo, tenké střevo, slepé střevo, močový měchýř",
    t4: "ušní boltec|boltec, kovadlinka, třmínek, kladívko, hlemýžď, sítnice, rohovka, duhovka, zornice, čočka, sklivec, patro, čípek, štítná žláza, příštítná tělíska, nadledvinky, hypofýza, šišinka, hypotalamus, mozeček, prodloužená mícha, hipokampus, amygdala, bránice, pobřišnice, osrdečník, aorta, dvanáctník, kostrč, křížová kost, holenní kost, lýtková kost, stehenní kost, pažní kost, loketní kost, vřetenní kost, čéška, Achillova šlacha|achillovka, meniskus, podpaží, kořen nosu, philtrum|nosní žlábek"
  },
  {
    zadani: "Hlavní města světa (mimo Evropu)",
    t1: "Washington, Tokio, Peking, Moskva",
    t2: "Ottawa, Canberra, Dillí|Nové Dillí, Káhira, Buenos Aires, Brasília|Brazílie, Mexiko|Ciudad de México|Mexico City, Soul, Bangkok, Jeruzalém, Teherán, Bagdád, Ankara",
    t3: "Lima, Santiago|Santiago de Chile, Bogotá, Caracas, Havana, Nairobi, Pretorie|Kapské Město, Rabat, Alžír, Tunis, Abuja, Akkra, Addis Abeba, Rijád, Dauhá, Abú Zabí, Kábul, Islámábád, Dháka, Kathmándú, Hanoj, Manila, Jakarta, Kuala Lumpur, Singapur, Wellington, Tchaj-pej|Taipei, Astana, Taškent, Ulánbátar, Damašek, Bejrút, Ammán",
    t4: "Ouagadougou|Uagadugu, Bamako, Niamey, Ndžamena|N'Djamena, Dakar, Nouakchott, Banjul, Bissau, Conakry|Konakry, Freetown, Monrovia, Jamoussoukro|Yamoussoukro, Lomé, Porto-Novo, Yaoundé|Jaunde, Libreville, Malabo, Kinshasa, Brazzaville, Luanda, Lusaka, Harare, Gaborone, Windhoek, Maputo, Lilongwe, Dodoma, Kampala, Kigali, Bujumbura|Gitega, Džibuti, Asmara, Mogadišu, Chartúm, Tripolis, Antananarivo, Port Louis, Victoria|Viktorie, Moroni, Thimphu, Naypyidaw|Neipyijto, Vientiane, Phnompenh|Phnom Penh, Dili, Bandar Seri Begawan, Port Moresby, Suva, Apia, Nukualofa, Tarawa, Funafuti, Majuro, Palikir, Ngerulmud, Malé, Sanaa, Maskat, Kuvajt, Manáma, Ašchabad, Dušanbe, Biškek, Paramaribo, Georgetown, Cayenne, Asunción, Montevideo, La Paz|Sucre, Quito, Managua, Tegucigalpa, San Salvador, Guatemala, Belmopan, San José, Panamá, Kingston, Port-au-Prince, Santo Domingo, Nassau, Bridgetown, Castries, Basseterre, Roseau, Kingstown, Port of Spain"
  }
];
