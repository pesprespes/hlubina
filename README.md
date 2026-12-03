# 🦐 Hlubina – jedna z milionu

Česká denní slovní hra inspirovaná hrou [Krillion](https://krillion.io).

- Každý den **7 zadání**, stejných pro všechny (mění se o půlnoci podle pražského času).
- Na každé zadání máš **25 sekund**.
- Body podle vzácnosti odpovědi: běžná 10 · méně častá 35 · vzácná 70 · perla 100.
- Každý bod = 10 metrů hloubky, maximum je 7 000 m.
- Volný ponor můžeš hrát neomezeně.

## Jak přidat odpovědi
Všechny kategorie jsou v souboru [`data.js`](data.js). Každá má úrovně `t1`–`t4`
(od nejběžnější po nejvzácnější), odpovědi jsou oddělené čárkou, varianty jedné
odpovědi svislítkem `|`.

## Spuštění
Je to čisté HTML + JS bez sestavování. Stačí otevřít `index.html`, nebo hostovat
přes GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

## R6 edice
Ve složce [`r6/`](r6/) je verze o Rainbow Six Siege (operátoři, mapy, zbraně, gadgety,
slang, režimy, esport). Používá stejnou herní logiku ze sdíleného `game.js`, jen jiná
data (`r6/data.js`) a vzhled. Neoficiální fanouškovská hra, nesouvisí s Ubisoftem.

## Company of Heroes edice
Ve složce [`coh/`](coh/) je verze o Company of Heroes 1, 2 a 3. Vzácnost odpovědí vychází
ze skutečných statistik hraní (coh3stats.com, coh2stats.com, cohdb.com, Steam); zdroje
jsou rozepsané na začátku `coh/data.js`.

## Letecké katastrofy
Ve složce [`letectvi/`](letectvi/) je vědomostní edice o historii letectví. Body se počítají
podle toho, jak známá je událost (zobrazení článku na anglické Wikipedii za 30 dní, XTools).
