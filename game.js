// Sdílená herní logika pro Hlubinu i R6 edici
(() => {
  const CFG = Object.assign({ jmeno: "Hlubina", klic: "hlubina", seed: "hlubina-" }, window.HRA || {});
  const BODY = {1:10, 2:35, 3:70, 4:100};
  const NAZEV = {1:"běžná", 2:"méně častá", 3:"vzácná", 4:"perla"};
  const EMOJI = {0:"⬛", 1:"⬜", 2:"🟦", 3:"🟪", 4:"🟨"};
  const KOL = 7, CAS = 25;
  const START = "2026-12-01";

  // ---------- pomocné ----------
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
                     .replace(/[^a-z0-9]+/g, " ").trim();
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({length: b.length + 1}, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(CFG.klic + ":" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(CFG.klic + ":" + k, JSON.stringify(v)); } catch {} }
  };
  const $ = id => document.getElementById(id);
  const fmt = n => n.toLocaleString("cs-CZ");

  // ---------- data ----------
  const KAT = window.KATEGORIE.map((k, idx) => {
    const odpovedi = []; const videno = new Set();
    for (const t of [1, 2, 3, 4]) {
      for (const polozka of (k["t" + t] || "").split(",")) {
        const vary = polozka.split("|").map(s => s.trim()).filter(Boolean);
        if (!vary.length) continue;
        const klice = vary.map(norm).filter(Boolean);
        if (klice.some(x => videno.has(x))) continue; // duplicita – nechá nižší úroveň
        klice.forEach(x => videno.add(x));
        odpovedi.push({ txt: vary[0], klice, tier: t });
      }
    }
    return { id: idx, zadani: k.zadani, odpovedi };
  });

  function najdi(kat, vstup) {
    const v = norm(vstup);
    if (!v) return null;
    for (const o of kat.odpovedi) if (o.klice.includes(v)) return o;
    const tol = v.length >= 9 ? 2 : v.length >= 5 ? 1 : 0;
    if (!tol) return null;
    let nej = null, nejD = tol + 1;
    for (const o of kat.odpovedi) for (const k of o.klice) {
      const d = lev(v, k, tol);
      if (d < nejD) { nejD = d; nej = o; }
    }
    return nej;
  }

  // ---------- denní výběr ----------
  function dnesPraha() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Prague" }).format(new Date());
  }
  function cisloDne(d) {
    return Math.round((Date.parse(d) - Date.parse(START)) / 864e5) + 1;
  }
  function rng(seed) {
    let h = 1779033703 ^ seed.length;
    for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  }
  function vyber(rand) {
    const idx = KAT.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx.slice(0, KOL).map(i => KAT[i]);
  }

  // ---------- stav hry ----------
  let hra = null, tik = null;

  function spust(denni) {
    const den = dnesPraha();
    hra = {
      denni, den, cislo: cisloDne(den),
      kola: vyber(denni ? rng(CFG.seed + den) : Math.random),
      i: 0, vysl: [], skore: 0
    };
    ukaz("sGame");
    kolo();
  }

  function kolo() {
    const k = hra.kola[hra.i];
    hra.spatne = []; hra.hotovo = false;
    $("hudRound").textContent = (hra.i + 1) + " / " + KOL;
    $("hudDepth").textContent = fmt(hra.skore * 10) + " m";
    $("prompt").textContent = k.zadani;
    $("feedback").textContent = "";
    $("used").innerHTML = "";
    $("revealWrap").innerHTML = "";
    $("inputWrap").style.display = "";
    $("answer").value = "";
    $("answer").disabled = false;
    tecky();
    setTimeout(() => $("answer").focus(), 50);
    const konec = performance.now() + CAS * 1000;
    $("timer").classList.remove("low");
    clearInterval(tik);
    tik = setInterval(() => {
      const zbyva = Math.max(0, konec - performance.now());
      $("timerBar").style.transform = `scaleX(${zbyva / (CAS * 1000)})`;
      if (zbyva < 6000) $("timer").classList.add("low");
      if (zbyva <= 0) uzavri(null);
    }, 50);
  }

  function tecky() {
    $("dots").innerHTML = Array.from({length: KOL}, (_, i) => {
      const r = hra.vysl[i];
      const c = r ? (r.odp ? "d" + r.odp.tier : "dx") : (i === hra.i ? "now" : "");
      return `<div class="dot ${c}"></div>`;
    }).join("");
  }

  $("form").addEventListener("submit", e => {
    e.preventDefault();
    if (!hra || hra.hotovo) return;
    const vstup = $("answer").value;
    if (!norm(vstup)) return;
    const o = najdi(hra.kola[hra.i], vstup);
    if (o) { uzavri(o, vstup); return; }
    hra.spatne.push(vstup.trim());
    $("used").innerHTML = hra.spatne.map(s => `<span>${esc(s)}</span>`).join("");
    $("feedback").textContent = "Tuhle odpověď neznáme. Zkus jinou.";
    $("answer").value = "";
    const f = $("form"); f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake");
  });

  function uzavri(odp) {
    if (hra.hotovo) return;
    hra.hotovo = true;
    clearInterval(tik);
    const k = hra.kola[hra.i];
    const body = odp ? BODY[odp.tier] : 0;
    hra.skore += body;
    hra.vysl.push({ zadani: k.zadani, odp, body });
    $("answer").disabled = true;
    $("inputWrap").style.display = "none";
    $("hudDepth").textContent = fmt(hra.skore * 10) + " m";
    document.body.style.setProperty("--depth", Math.min(1, hra.skore / 700));
    bubliny(odp ? odp.tier * 4 : 2);
    tecky();

    const perly = k.odpovedi.filter(o => o.tier === 4 && o !== odp);
    const ukazka = zamichej(perly).slice(0, 3).map(o => `<b>${esc(o.txt)}</b>`).join(", ");
    const posl = hra.i === KOL - 1;
    $("revealWrap").innerHTML = `
      <div class="reveal">
        ${odp
          ? `<div class="lbl c${odp.tier}">${NAZEV[odp.tier]} · +${body} b · +${body * 10} m</div>
             <div class="big">${esc(odp.txt)}</div>`
          : `<div class="lbl cx">Čas vypršel</div><div class="big">0 m</div>`}
        ${ukazka ? `<div class="pearls">Perly, které šly napsat: ${ukazka}</div>` : ""}
      </div>
      <button class="btn" id="nextBtn" style="margin-top:14px">${posl ? "Vynořit se a ukázat výsledek" : "Další zadání →"}</button>`;
    const nb = $("nextBtn");
    nb.focus();
    nb.onclick = () => { hra.i++; if (hra.i < KOL) kolo(); else konecHry(); };
  }

  function konecHry() {
    const m = hra.skore * 10;
    $("resDepth").innerHTML = fmt(m) + " <small>m</small>";
    $("resRank").textContent = hodnost(m);
    $("resRows").innerHTML = hra.vysl.map(r => `
      <div class="row"><div><div class="q">${esc(r.zadani)}</div>${r.odp ? `<span class="c${r.odp.tier}">${esc(r.odp.txt)}</span>` : `<span class="cx">nic</span>`}</div>
      <div class="pts">${r.body ? "+" + fmt(r.body * 10) + " m" : "0 m"}</div></div>`).join("");

    if (hra.denni) {
      const s = store.get("stats", { hry: 0, nej: 0, serie: 0, posledni: null, dny: {} });
      if (!s.dny[hra.den]) {
        const vcera = new Date(Date.parse(hra.den) - 864e5).toISOString().slice(0, 10);
        s.serie = s.posledni === vcera ? s.serie + 1 : 1;
        s.posledni = hra.den; s.hry++; s.nej = Math.max(s.nej, m);
        s.dny[hra.den] = { m, emoji: sdilEmoji() };
        store.set("stats", s);
      }
      $("resStats").innerHTML = `
        <div class="stat"><b>${s.serie}</b><span>série dnů</span></div>
        <div class="stat"><b>${s.hry}</b><span>ponorů</span></div>
        <div class="stat"><b>${fmt(s.nej)}</b><span>nejhlubší (m)</span></div>`;
      $("resStats").style.display = "";
    } else {
      $("resStats").style.display = "none";
    }
    ukaz("sResult");
    bubliny(20);
  }

  function hodnost(m) {
    if (CFG.hodnosti) { for (const [min, t] of CFG.hodnosti) if (m >= min) return t; }
    if (m >= 6000) return "🦑 Obr z hlubin";
    if (m >= 4500) return "🐙 Pán propasti";
    if (m >= 3000) return "🐋 Hlubinný potápěč";
    if (m >= 1800) return "🐟 Zkušený ponorník";
    if (m >= 800)  return "🦐 Krevetka na cestě dolů";
    return "🫧 Šnorchlař u hladiny";
  }
  const sdilEmoji = () => hra.vysl.map(r => EMOJI[r.odp ? r.odp.tier : 0]).join("");

  $("shareBtn").onclick = async () => {
    const txt = `${CFG.jmeno} ${hra.denni ? "#" + hra.cislo : "(volný ponor)"} 🌊\n${fmt(hra.skore * 10)} m · ${hodnost(hra.skore * 10)}\n${sdilEmoji()}\n${location.href.split("#")[0]}`;
    try {
      if (navigator.share) { await navigator.share({ text: txt }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(txt); toast("Zkopírováno do schránky"); }
    catch { prompt("Zkopíruj si výsledek:", txt); }
  };

  // ---------- obrazovky ----------
  function ukaz(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id));
    window.scrollTo(0, 0);
  }
  function domu() {
    clearInterval(tik);
    document.body.style.setProperty("--depth", 0);
    const s = store.get("stats", { dny: {} });
    const dnes = s.dny && s.dny[dnesPraha()];
    $("dailyBtn").textContent = dnes ? "Denní ponor ✓ (zahrát znovu)" : "Denní ponor #" + cisloDne(dnesPraha());
    $("introNote").textContent = dnes ? `Dnes už máš ${fmt(dnes.m)} m ${dnes.emoji}. Nový ponor o půlnoci.` : `${KAT.length} kategorií, ${fmt(KAT.reduce((a, k) => a + k.odpovedi.length, 0))} odpovědí.`;
    ukaz("sIntro");
  }

  $("dailyBtn").onclick = () => spust(true);
  $("freeBtn").onclick = () => spust(false);
  $("againBtn").onclick = () => spust(false);
  $("homeBtn").onclick = domu;
  $("helpBtn").onclick = () => $("help").showModal();

  // ---------- drobnosti ----------
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function zamichej(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function toast(t) { const el = $("toast"); el.textContent = t; el.classList.add("on"); setTimeout(() => el.classList.remove("on"), 1800); }
  function bubliny(n) {
    const box = $("bubbles");
    for (let i = 0; i < n; i++) {
      const b = document.createElement("div"); b.className = "bub";
      const s = 4 + Math.random() * 14;
      Object.assign(b.style, { width: s + "px", height: s + "px", left: Math.random() * 100 + "vw",
        animationDuration: 4 + Math.random() * 5 + "s", animationDelay: Math.random() * 1.5 + "s" });
      b.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
      box.appendChild(b); setTimeout(() => b.remove(), 11000);
    }
  }
  setInterval(() => bubliny(1), 1400);

  // test hook
  window.__hra = { KAT, najdi, norm, vyber, rng };
  domu();
  if (!store.get("videlNapovedu", false)) { store.set("videlNapovedu", true); }
})();
