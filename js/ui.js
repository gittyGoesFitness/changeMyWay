/* Change My Way: Oberflaeche */
(function () {
'use strict';
const VERSION = '0.5'; /* vor jeder Veroeffentlichung fragen: erhoehen oder gleiche Version */
const L = window.Logik, KEY = 'cmw.stand.v1', NS = 'http://www.w3.org/2000/svg';
const NV = '#10243a', FA = '#c2410c', GR = '#51637a';
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const KURZ = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'];
const CAMPS = [[0, 'Basecamp', 'Aufbruch', 'Hier beginnt dein Weg zur Spitze.'], [16, 'Erweiterungscamp', 'Erster Anstieg', 'Der erste Anstieg ist geschafft.'], [35, 'Zwischencamp', 'Halbzeit', 'Halbzeit. Ab hier siehst du den Gipfel.'], [52, 'Übernachtungscamp', 'Letzte Meter', 'Kräfte sammeln für die letzten Meter.'], [70, 'Gipfel', 'Ganz oben', 'Ganz oben. Zehn Wochen, die sich gelohnt haben.']];
const SAETZE = ["Aufgebrochen. Das Basecamp liegt hinter dir.", "Jeder Schritt zählt.", "Schon ganz gut. Du findest deinen Tritt.", "Der Weg steigt an, und du gehst mit.", "Erweiterungscamp erreicht. Ein starker Anfang.", "Langsam kommst du in den Rhythmus.", "Stark. Das Tal wird immer kleiner.", "Du hältst durch, auch wenn es steiler wird.", "Weiter so. Das Zwischencamp ist in Sicht.", "Richtig stark. Mit jedem Schritt gewinnst du an Höhe.", "Zwischencamp erreicht. Die Hälfte des Aufstiegs liegt hinter dir.", "Ab hier wird heruntergezählt. Noch 8 Termine bis zum Gipfel.", "Der größere Teil des Aufstiegs liegt unter dir. Noch 7 Termine.", "Dranbleiben lohnt sich, die Aussicht wird besser. Noch 6 Termine.", "Der Gipfel rückt näher. Noch 5 Termine.", "Übernachtungscamp erreicht. Kräfte sammeln, noch 4 Termine.", "Jetzt zählt es. Der Gipfelanstieg beginnt. Nur noch 15 Tage und 3 Termine.", "Du hast es gleich geschafft. Nur noch 11 Tage und 2 Termine.", "Die letzten Meter. Nur noch 8 Tage und 1 Termin.", "Gipfel erreicht. Zehn Wochen, und du stehst ganz oben."];
const ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const heute = () => { if (window.__HEUTE) return window.__HEUTE; const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const d0 = (s) => new Date(s + 'T00:00:00Z');
const tagMonat = (s) => d0(s).getUTCDate() + '. ' + MONATE[d0(s).getUTCMonth()];
const wtagLang = (s) => L.WT[L.wtag(s)] + ', ' + tagMonat(s);
const lang = (s) => wtagLang(s) + ' ' + d0(s).getUTCFullYear();
const mittel = (s) => L.WT[L.wtag(s)].slice(0, 2) + ', ' + tagMonat(s) + ' ' + d0(s).getUTCFullYear();
const kurz = (s) => L.WT[L.wtag(s)].slice(0, 2) + ', ' + d0(s).getUTCDate() + '. ' + KURZ[d0(s).getUTCMonth()] + ' ' + d0(s).getUTCFullYear();

let z = null, seite = 0, groesse = 'se', W = 375, H = 667, meldung = '', letzterTag = '';
const buehne = document.getElementById('buehne');
const speichere = () => { try { localStorage.setItem(KEY, JSON.stringify(z)); } catch (e) { hinweis('Der Stand konnte nicht gespeichert werden.'); } };
const lade = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
function hinweis(text) {
  const p = document.createElement('p'); p.className = 'meldung'; p.setAttribute('role', 'alert'); p.textContent = text;
  document.body.appendChild(p); setTimeout(() => p.remove(), 4500);
}
const haeufig = () => z.plan.haeufigkeit.split(':')[0];

function passe() {
  const b = window.innerWidth, h = window.innerHeight;
  groesse = h / b > 1.9 ? 'g14' : 'se';
  return groesse;
}
function skaliere(w, h) {
  W = w; H = h;
  const s = Math.min(window.innerWidth / w, window.innerHeight / h);
  buehne.style.width = w + 'px'; buehne.style.height = h + 'px';
  buehne.style.transform = 'translate(' + (window.innerWidth - w * s) / 2 + 'px,' + (window.innerHeight - h * s) / 2 + 'px) scale(' + s + ')';
}
function zeige(name) {
  const t = document.getElementById('t-' + name + '-' + groesse);
  buehne.replaceChildren(t.content.cloneNode(true));
  const r = buehne.firstElementChild;
  skaliere(parseInt(r.style.width, 10) || 375, parseInt(r.style.height, 10) || (groesse === 'se' ? 667 : 812));
  return buehne;
}

/* Wehende Fahne "Only 10 Weeks to Go" */
function wehen(root) {

  const tuch = root.querySelector('[data-tuch]'), b1 = root.querySelector('[data-b1]'), b2 = root.querySelector('[data-b2]');
  const NS = 'http://www.w3.org/2000/svg', N = 22, L = 162, FH = 60, teile = [];
  const ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (let i = 0; i < N; i++) { const p = document.createElementNS(NS, 'path'); tuch.appendChild(p); teile.push(p); }
  const male = (phase) => {
    const y = (u) => FH / 2 + Math.sin(u * 7.5 - phase) * 8 * Math.pow(u, .8) + Math.sin(u * 13 - phase * 1.6) * 1.6 * u;
    for (let i = 0; i < N; i++) {
      const a = i / N, b = (i + 1) / N, k = Math.max(-1, Math.min(1, (y(b) - y(a)) * N / FH * .32));
      const c = k > 0 ? [194 - 44 * k, 65 - 20 * k, 12] : [194 - 26 * k, 65 - 38 * k, 12 - 22 * k];
      const x1 = (a * L).toFixed(1), x2 = (b * L + 1.3).toFixed(1);
      teile[i].setAttribute('d', 'M' + x1 + ' ' + (y(a) - FH / 2).toFixed(1) + 'L' + x2 + ' ' + (y(b) - FH / 2).toFixed(1) + 'L' + x2 + ' ' + (y(b) + FH / 2).toFixed(1) + 'L' + x1 + ' ' + (y(a) + FH / 2).toFixed(1) + 'Z');
      teile[i].setAttribute('fill', 'rgb(' + c.map(Math.round).join(',') + ')');
    }
    let d1 = '', d2 = '';
    for (let i = 0; i <= N; i++) { const x = (i / N * L).toFixed(1), v = y(i / N) - FH / 2; d1 += (i ? 'L' : 'M') + x + ' ' + (v + 26).toFixed(1); d2 += (i ? 'L' : 'M') + x + ' ' + (v + 50).toFixed(1); }
    b1.setAttribute('d', d1); b2.setAttribute('d', d2);
  };
  male(0);
  if (ruhig) return;
  const bild = (t) => { if (!root.isConnected) return; male(t * .0042); requestAnimationFrame(bild); };
  requestAnimationFrame(bild);

}

/* Dateien */
function waehle(fertig) {
  const f = document.createElement('input'); f.type = 'file'; f.accept = '.csv,text/csv,text/comma-separated-values,text/plain'; f.style.display = 'none';
  f.addEventListener('change', () => { const d = f.files[0]; if (d) d.text().then(fertig).catch((e) => hinweis(e.message)); f.remove(); });
  document.body.appendChild(f); f.click();
}
const importiere = () => waehle((text) => { z = L.neu(L.liesImport(text), text); seite = 0; meldung = ''; speichere(); male(); });
const stelleHer = () => waehle((text) => { z = L.stelleWiederHer(text, heute()); seite = 0; meldung = ''; speichere(); male(); });
async function exportiere() {
  const vorher = z.gesichert.slice(), tag = z.start ? L.tagNr(z, heute()) : 0;
  z.plan.exporte.forEach((e) => { if (tag >= e && !z.gesichert.includes(e)) z.gesichert.push(e); });
  const name = 'ChangeMyWay-Export-' + heute() + '.csv', text = L.exportiere(z, heute());
  const datei = new File([text], name, { type: 'text/csv' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [datei] })) await navigator.share({ files: [datei] });
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(datei); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
    speichere(); male();
  } catch (e) { z.gesichert = vorher; if (e.name !== 'AbortError') hinweis('Der Export hat nicht geklappt.'); }
}

/* Demo-Video vom Startbildschirm aus */
function demoVideo() {
  const d = document.createElement('div'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Demo-Video'); d.setAttribute('data-video', '');
  d.style.cssText = 'position:fixed;inset:0;z-index:30;background:#000;display:flex;box-sizing:border-box;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';
  const v = document.createElement('video'); v.src = 'Marketing/ChangeMyWay-Demo.mp4'; v.controls = true; v.playsInline = true;
  v.style.cssText = 'width:100%;height:100%;min-height:0;object-fit:contain';
  const zu = document.createElement('button'); zu.type = 'button'; zu.setAttribute('aria-label', 'Video schließen'); zu.textContent = '×';
  zu.style.cssText = 'position:absolute;right:12px;top:calc(env(safe-area-inset-top) + 12px);width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.9);color:' + NV + ';font:inherit;font-size:28px;line-height:1';
  const schliesse = () => { v.pause(); d.remove(); };
  zu.addEventListener('click', schliesse); v.addEventListener('ended', schliesse);
  v.addEventListener('error', () => { schliesse(); hinweis('Das Video braucht eine Internetverbindung.'); });
  d.append(v, zu); document.body.appendChild(d);
  const p = v.play(); if (p) p.catch(() => {});
}
function videoKnopf(r) {
  const s = r.querySelector('section'), b = document.createElement('button');
  b.type = 'button'; b.setAttribute('aria-label', 'Demo-Video abspielen'); b.setAttribute('data-demo', '');
  b.style.cssText = 'position:absolute;right:16px;bottom:' + (parseInt(s.style.height, 10) + 14) + 'px;width:56px;height:56px;padding:0;display:flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(16,36,58,.35)';
  b.innerHTML = '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="' + FA + '"><rect x="2" y="8" width="18" height="14" rx="3.500"></rect><path d="M21 13l7-4v12l-7-4z"></path></svg>';
  b.addEventListener('click', demoVideo); s.parentElement.appendChild(b);
}

function willkommen() {
  const r = zeige('willkommen'), k = r.querySelectorAll('section button');
  k[0].addEventListener('click', importiere); k[1].addEventListener('click', stelleHer);
  wehen(r); videoKnopf(r);
}

function challenge(r) {
  const box = r.querySelector('[data-box]'), innen = box.firstElementChild, zu = box.querySelector('[data-zu]');
  const p = innen.querySelectorAll(':scope > p');
  p[0].textContent = z.plan.gewohnheit; p[1].textContent = haeufig() + ', 10 Wochen lang';
  const muster = innen.querySelector(':scope > div');
  innen.querySelectorAll(':scope > div').forEach((e) => e.remove());
  z.plan.teile.forEach((t) => {
    const e = muster.cloneNode(true), q = e.querySelectorAll('p');
    q[0].textContent = L.WT[t.von] + ' bis ' + L.WT[t.bis]; q[1].textContent = t.aufgabe; innen.insertBefore(e, zu);
  });
  innen.style.maxHeight = (H - 60) + 'px'; innen.style.overflowY = 'auto';
  r.querySelector('[data-auf]').addEventListener('click', () => { box.style.display = 'flex'; });
  return { box, zu };
}
const datumsfeld = (f) => f.addEventListener('click', () => { try { f.showPicker(); } catch (e) {} });

function start() {
  const r = zeige('start'), feld = r.querySelector('input[type=date]'), a = r.querySelector('section [data-start]'), ziel = r.querySelector('[data-ziel]');
  const name = r.querySelectorAll('section > p')[1]; name.textContent = z.plan.gewohnheit;
  feld.min = feld.value = heute(); datumsfeld(feld);
  const neu = () => { if (!feld.value || feld.value < feld.min) feld.value = feld.min; a.textContent = lang(feld.value); ziel.textContent = lang(L.plus(feld.value, 69)); };
  feld.addEventListener('input', neu); feld.addEventListener('change', neu); neu();
  const knopf = r.querySelector('[data-start-knopf]');
  const frei = () => {
    knopf.disabled = false; knopf.style.background = '#1f7a3a'; knopf.style.color = '#fff';
    r.querySelector('[data-hinweis]').style.visibility = 'hidden';
    const f = r.querySelector('[data-finger]'); if (f) f.style.display = 'none';
  };
  const { box, zu } = challenge(r);
  zu.addEventListener('click', () => { box.style.display = 'none'; z.gesehen = true; speichere(); frei(); });
  if (z.gesehen) frei();
  knopf.addEventListener('click', () => { L.brichAuf(z, feld.value); meldung = ''; seite = 0; speichere(); male(); });
}

function warten() {
  const r = zeige('warten'), n = L.diff(heute(), z.start), feld = r.querySelector('input[type=date]');
  r.querySelector('[data-zahl]').textContent = n; r.querySelector('[data-einheit]').textContent = n === 1 ? 'Tag' : 'Tagen';
  r.querySelector('section [data-start]').textContent = mittel(z.start); r.querySelector('section [data-ziel]').textContent = mittel(L.plus(z.start, 69));
  feld.min = heute(); feld.value = z.start; datumsfeld(feld);
  feld.addEventListener('change', () => { if (feld.value && feld.value >= feld.min) { z.start = feld.value; speichere(); male(); } });
  const { box, zu } = challenge(r);
  zu.addEventListener('click', () => { box.style.display = 'none'; });
}

function absturz() {
  const r = zeige('absturz'), q = (s) => r.querySelector(s), feld = q('[data-tag]');
  const p = r.querySelectorAll('section > p')[0];
  p.textContent = 'Versäumt: ' + z.absturz.aufgabe + ', bis ' + tagMonat(z.absturz.bis);
  const werte = r.querySelectorAll('section > div:first-of-type > div');
  werte[2].children[1].textContent = z.abstuerze;
  werte[3].children[1].textContent = 'bis ' + CAMPS.find((c) => c[0] === Math.max(0, z.bester))[1];
  feld.min = feld.value = heute(); datumsfeld(feld);
  const neu = () => { if (!feld.value || feld.value < feld.min) feld.value = feld.min; q('section [data-start]').textContent = kurz(feld.value); q('section [data-ziel]').textContent = kurz(L.plus(feld.value, 69)); };
  feld.addEventListener('change', neu); neu();
  q('section button').addEventListener('click', () => { L.brichAuf(z, feld.value); meldung = ''; seite = 0; speichere(); male(); });
}

/* ---------- Hauptansicht: Heute / Streak / Daten ---------- */
const HH = 2230;
const X = (d) => 187 + 112 * Math.sin(d * .449 + .4) * (d > 60 ? 1 - Math.max(0, (d - 60) / 10) * .97 : 1), Y = (d) => 2080 - d * 25;
const pfad = (a, b) => { let p = ''; const k = Math.max(2, Math.ceil((b - a) * 5)); for (let i = 0; i <= k; i++) { const d = a + (b - a) * i / k; p += (i ? 'L' : 'M') + X(d).toFixed(1) + ' ' + Y(d).toFixed(1); } return p; };
function wegtage(liste) {
  let vor = 0;
  return liste.map((t) => { const a = L.diff(z.start, t.von) + 1; vor = Math.min(69.5, Math.max((a + t.tag) / 2 - .5, vor + 1.5)); return vor; });
}
const haken = (farbe) => '<path d="M-7 .500L-2 5.500L7.500 -5" fill="none" stroke="' + farbe + '" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"></path>';

function satzFuer(l) {
  if (l.ausgerutscht) return 'Ausgerutscht. Halt dich fest und trag den Termin nach.';
  if (meldung) return meldung;
  if (l.tag === 53 && !l.ziel) return 'Die letzten Meter haben begonnen. Ab jetzt kann nichts mehr nachgetragen werden.';
  if (l.n === 0) return 'Nur zehn Wochen bis zum Gipfel. Los geht es.';
  return stufensatz(l);
}
function stufensatz(l) {
  if (l.liste.length !== 20) return '';
  const rest = 20 - l.n, tage = Math.max(0, 70 - l.tag), t = rest === 1 ? '1 Termin' : rest + ' Termine';
  if (l.n === 17) return 'Jetzt zählt es. Der Gipfelanstieg beginnt. Nur noch ' + tage + ' Tage und ' + t + '.';
  if (l.n === 18) return 'Du hast es gleich geschafft. Nur noch ' + tage + ' Tage und ' + t + '.';
  if (l.n === 19) return 'Die letzten Meter. Nur noch ' + tage + ' Tage und ' + t + '.';
  return SAETZE[l.n - 1] || '';
}

function haupt() {
  const r = zeige('heute'), q = (s) => r.querySelector(s), wurzel = buehne.firstElementChild;
  let l = L.lage(z, heute());
  if (!z.start) return male();
  const tage = wegtage(l.liste), blick = groesse === 'se' ? 150 : 190;
  /* iPhone 14: Die Leiste sitzt hoeher, damit die Beschriftung am unteren Rand nicht abgeschnitten wird. */
  if (groesse === 'g14') { q('nav').style.paddingBottom = '50px'; q('section').style.bottom = '107px'; }
  const h2 = q('header h2'); h2.textContent = z.plan.gewohnheit; h2.nextElementSibling.textContent = haeufig();
  const sc = q('[data-scroll]'), farbe = q('[data-farbe]'), svg = q('[data-scroll] svg[role=img][width="375"]');
  svg.setAttribute('aria-label', 'Route mit ' + l.liste.length + ' Terminen');
  let s = '<path d="' + pfad(0, 71.6) + '" fill="none" stroke="' + NV + '" stroke-opacity=".55" stroke-width="2.500" stroke-dasharray="7 8" stroke-linecap="round"></path><path d="M187 281V190" stroke="#55657a" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"></path><path data-schatten d="M0 0" fill="none" stroke="' + NV + '" stroke-opacity=".35" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"></path><path data-weg d="M0 0" fill="none" stroke="#ff6a1f" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"></path>';
  const wand = svg.querySelector('[data-wand]').innerHTML;
  z.plan.exporte.forEach((e) => { const d = e - .02; s += '<g data-export="' + e + '" role="img" aria-label="Export an Tag ' + e + '" transform="translate(' + X(d).toFixed(1) + ' ' + Y(d).toFixed(1) + ')"><circle r="11" stroke-width="1.500"></circle><path d="M0 -5v8m-3.500 -3l3.500 3.500l3.500 -3.500" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>'; });
  l.liste.forEach((t, i) => {
    s += '<g data-punkt="' + i + '" role="button" tabindex="0" style="cursor:pointer" aria-label="Termin ' + (i + 1) + ': Aufgabe anzeigen" transform="translate(' + X(tage[i]).toFixed(1) + ' ' + Y(tage[i]).toFixed(1) + ')"><circle r="24" fill="transparent"></circle><g data-auf><circle r="16" fill="#f6f3ec" stroke="#55657a" stroke-width="1.500" stroke-dasharray="3 3"></circle><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#44546a">' + (i + 1) + '</text></g><g data-zu></g></g>';
  });
  svg.innerHTML = s + '<g data-wand>' + wand + '</g>';
  const weg = q('[data-weg]'), schatten = q('[data-schatten]'), fig = q('[data-wand]'), tipp = q('[data-naechste]');
  /* Gipfeldatum auf den Karten */
  r.querySelectorAll('[data-camp="20"] p').forEach((p) => { if (p.textContent === '13. März') p.textContent = tagMonat(L.plus(z.start, 69)); });

  const wo = () => { if (l.ziel) return 71; if (l.exportFaellig && !l.dran) return l.exportFaellig - 2.8; const n = l.n; return n ? (tage[n - 1] + tage[n]) / 2 : tage[0] / 2; };
  const farbeBis = (d) => {
    const y = d >= 71 ? -400 : Y(d) - 75 - Math.max(0, d - 69) * 320, m = 'linear-gradient(to bottom, transparent ' + y.toFixed(1) + 'px, #000 ' + (y + 75).toFixed(1) + 'px)';
    farbe.style.webkitMaskImage = m; farbe.style.maskImage = m;
    const p = pfad(0, d); weg.setAttribute('d', p); schatten.setAttribute('d', p);
    fig.setAttribute('transform', 'translate(' + X(d).toFixed(1) + ' ' + Y(d).toFixed(1) + ')');
  };
  const ansicht = (d) => { sc.scrollTop = Math.max(0, Y(d) - (d > 69 ? 250 : blick)); };
  const punkte = () => {
    const ex = !l.dran ? l.exportFaellig : null;
    r.querySelectorAll('[data-punkt]').forEach((e) => {
      const i = +e.dataset.punkt, da = z.erledigt[i], zu = e.querySelector('[data-zu]');
      e.querySelector('[data-auf]').style.display = da ? 'none' : '';
      zu.innerHTML = !da ? '' : da.nach ? '<circle r="18" fill="#fff"></circle><circle r="16" fill="none" stroke="' + FA + '" stroke-width="3" stroke-dasharray="5 4"></circle>' + haken(FA) : '<circle r="18" fill="' + FA + '" stroke="#fff" stroke-width="3"></circle>' + haken('#fff');
    });
    r.querySelectorAll('[data-export]').forEach((e) => { const an = z.gesichert.includes(+e.dataset.export); e.firstChild.setAttribute('fill', an ? NV : '#f6f3ec'); e.firstChild.setAttribute('stroke', an ? '#fff' : '#55657a'); e.lastChild.setAttribute('stroke', an ? '#fff' : '#55657a'); });
    const erreicht = L.camps(z, l.liste);
    r.querySelectorAll('[data-camp]').forEach((e, k) => {
      const c = CAMPS[k][0], da = erreicht.includes(c), ges = z.fahnen.includes(c);
      e.querySelector('[data-leer]').style.display = da ? 'none' : ''; e.querySelector('[data-hin]').style.display = da && !ges ? 'flex' : 'none'; e.querySelector('[data-voll]').style.display = da && ges ? '' : 'none';
    });
    q('[data-rest]').textContent = l.ziel ? l.n + '/' + l.n : Math.max(0, 70 - l.tag); q('[data-resttext]').textContent = l.ziel ? 'Termine' : 'Tage noch';
    const t = l.naechster === null ? null : l.liste[l.naechster];
    q('[data-aufg]').textContent = ex ? 'Export starten' : l.ziel ? 'Gipfel erreicht' : t ? t.aufgabe : '';
    q('[data-bis]').textContent = ex ? 'Deine Sicherung von Tag ' + ex : l.ziel ? 'Alle ' + l.n + ' Termine geschafft.' : !t ? '' : l.ausgerutscht ? 'War fällig bis ' + wtagLang(t.bis) : l.dran ? 'Bis ' + wtagLang(t.bis) : 'Ab ' + wtagLang(t.von);
    q('[data-zahl]').textContent = l.n + ' von ' + l.liste.length; q('[data-satz]').textContent = satzFuer(l);
    const knopf = ex || l.dran;
    q('[data-tipptext]').textContent = ex ? 'Erledigt? Tippe auf den grünen Pfeil.' : l.dran ? 'Erledigt? Tippe auf den grünen Haken.' : l.ziel ? '' : 'Heute ist nichts zu tun.';
    tipp.style.display = knopf ? 'block' : 'none';
    tipp.querySelector('path').setAttribute('d', ex ? 'M15 5v16m-7 -6l7 7l7 -7M7 26h16' : 'M6 16l6 6l12 -13');
    if (knopf) {
      const d = ex ? ex - .02 : tage[l.naechster];
      tipp.style.left = (X(d) - 30) + 'px'; tipp.style.top = (Y(d) - 30) + 'px';
      tipp.setAttribute('aria-label', ex ? 'Export starten' : 'Task erledigt: ' + t.aufgabe);
    }
    /* Der Textbereich waechst mit langen Aufgaben, die Route wird entsprechend kuerzer. */
    const feld = q('section'); feld.style.height = 'auto';
    sc.style.height = (feld.parentNode.clientHeight - parseInt(feld.style.bottom, 10) - feld.offsetHeight - sc.offsetTop) + 'px';
  };

  let pos = wo(), lauf = 0, laeuft = false;
  const gehe = (ziel, von, dauer, fertig) => {
    const t0 = performance.now(); cancelAnimationFrame(lauf); laeuft = true; tipp.style.display = 'none';
    const schritt = (t) => {
      if (!wurzel.isConnected) return;
      const x = ruhig ? 1 : Math.min(1, Math.max(0, (t - t0) / dauer)), e = x * x * (3 - 2 * x); pos = von + (ziel - von) * e; farbeBis(pos); ansicht(pos);
      if (x < 1) lauf = requestAnimationFrame(schritt); else { laeuft = false; fertig(); }
    };
    lauf = requestAnimationFrame(schritt);
  };

  /* Antippen eines Routenpunkts zeigt die Aufgabe. Die Kartenebene darueber darf das nicht abfangen. */
  fig.style.pointerEvents = 'none'; svg.setAttribute('role', 'group');
  const ebene = q('[data-camp]').parentNode; ebene.style.pointerEvents = 'none';
  [...ebene.children].forEach((e) => { e.style.pointerEvents = 'auto'; });
  const info = document.createElement('div');
  info.setAttribute('role', 'dialog'); info.setAttribute('data-info', '');
  info.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(16,36,58,.6);z-index:6';
  wurzel.appendChild(info);
  info.addEventListener('click', (e) => { if (e.target === info || e.target.closest('button')) info.style.display = 'none'; });
  const zeigeAufgabe = (i) => {
    const t = l.liste[i], e = z.erledigt[i];
    const stand = e ? (e.nach ? 'Nachgetragen am ' : 'Erledigt am ') + tagMonat(e.am) : t.bis < heute() ? 'Noch nachzutragen' : t.von <= heute() ? 'Jetzt fällig' : 'Kommt noch';
    info.setAttribute('aria-label', 'Termin ' + (i + 1));
    info.innerHTML = '<div style="width:300px;box-sizing:border-box;padding:20px;border-radius:18px;background:#fff;text-align:center"><p style="margin:0;font-size:13px;font-weight:700;color:' + GR + '">Termin ' + (i + 1) + ' von ' + l.liste.length + '</p><h2 style="margin:4px 0 12px;font-size:21px;line-height:27px;font-weight:800">' + esc(t.aufgabe) + '</h2><p style="margin:0;font-size:14px;line-height:20px;color:' + GR + '">Spätestens fällig am</p><p style="margin:2px 0 6px;font-size:17px;line-height:23px;font-weight:800">' + wtagLang(t.bis) + '</p><p style="margin:0;font-size:13px;line-height:18px;color:' + GR + '">Abhaken ab ' + wtagLang(t.von) + '</p><p style="margin:8px 0 16px;font-size:14px;font-weight:800;color:' + FA + '">' + stand + '</p><button type="button" style="display:block;width:100%;height:48px;border:2px solid ' + NV + ';border-radius:12px;background:#fff;color:' + NV + ';font:inherit;font-size:16px;font-weight:800">Schließen</button></div>';
    info.style.display = 'flex';
  };
  r.querySelectorAll('[data-punkt]').forEach((e) => {
    e.addEventListener('click', () => zeigeAufgabe(+e.dataset.punkt));
    e.addEventListener('keydown', (k) => { if (k.key === 'Enter' || k.key === ' ') zeigeAufgabe(+e.dataset.punkt); });
  });

  /* Ueberlagerung fuer Streak, Daten, Ziel */
  const nav = q('nav'), tabs = [...nav.querySelectorAll('button')], unten = parseInt(nav.style.paddingBottom, 10) || 0, oben = groesse === 'se' ? 20 : 45;
  const flaeche = document.createElement('div');
  flaeche.style.cssText = 'position:absolute;left:0;right:0;top:' + (oben + 64) + 'px;bottom:' + (57 + unten) + 'px;overflow-y:auto;background:#fff;color:' + NV + ';display:none;z-index:3';
  nav.parentNode.insertBefore(flaeche, nav);
  const zeigeSeite = (n) => {
    seite = Math.max(0, Math.min(2, n));
    const inhalt = seite === 1 ? streakSeite(l) : seite === 2 ? datenSeite(l) : l.ziel ? zielSeite(l) : '';
    flaeche.innerHTML = inhalt; flaeche.style.display = inhalt ? 'block' : 'none'; flaeche.scrollTop = 0;
    tabs.forEach((b, i) => { const c = i === seite ? FA : GR; b.style.color = c; b.style.fontWeight = i === seite ? 700 : 500; b.querySelector('svg').setAttribute('stroke', c); b.querySelector('svg').setAttribute('stroke-width', i === seite ? 2.4 : 1.8); });
  };
  tabs.forEach((b, i) => b.addEventListener('click', () => zeigeSeite(i)));

  tipp.addEventListener('click', () => {
    if (laeuft) return;
    if (!l.dran && l.exportFaellig) { exportiere(); return; }
    const war = l.ausgerutscht;
    if (!L.hake(z, heute())) return male();
    l = L.lage(z, heute());
    meldung = war ? 'Nachgetragen. Du hast dich gefangen, weiter nach oben.' : z.abstuerze > 0 && l.n === 1 ? 'Wieder aufgebrochen. Diesmal bis ganz nach oben.' : l.ziel ? 'Gipfel erreicht. Zehn Wochen, und du stehst ganz oben.' : stufensatz(l);
    speichere(); punkte(); gehe(wo(), pos, 1200, () => { punkte(); if (l.ziel) zeigeSeite(0); });
  });
  r.querySelectorAll('[data-camp]').forEach((e, k) => {
    e.querySelector('[data-hin]').addEventListener('click', () => { z.fahnen.push(CAMPS[k][0]); meldung = CAMPS[k][3]; speichere(); punkte(); });
    e.querySelector('[data-voll]').addEventListener('click', () => { e.querySelector('[data-voll]').classList.toggle('weht'); q('[data-satz]').textContent = CAMPS[k][3]; });
    e.querySelectorAll('[data-voll] svg path[fill="' + FA + '"]').forEach((p) => p.classList.add('tuch'));
  });

  flaeche.addEventListener('click', (e) => {
    const k = (sel) => e.target.closest(sel);
    if (k('[data-flagge]')) k('[data-flagge]').classList.toggle('weht');
    if (k('[data-export-knopf]')) exportiere();
    if (k('[data-herstellen]')) stelleHer();
    if (k('[data-neu]')) frage.style.display = 'flex';
    if (k('[data-hissen]')) {
      k('[data-hissen]').style.display = 'none';
      flaeche.querySelector('[data-hoch]').style.transform = 'translateY(0)'; flaeche.querySelector('[data-weh]').classList.add('weht');
      if (!z.fahnen.includes(70)) { z.fahnen.push(70); speichere(); }
      /* Die Route faehrt einmal vom Basecamp bis zum Gipfel vorbei. */
      if (!ruhig) setTimeout(() => { if (!wurzel.isConnected || seite !== 0) return; flaeche.style.display = 'none'; gehe(71, 0, 4000, () => { punkte(); if (seite === 0) flaeche.style.display = 'block'; }); }, 2600);
    }
  });
  const vorlage = document.getElementById('t-frage').content.cloneNode(true);
  const frage = vorlage.querySelector('[data-frage]');
  wurzel.appendChild(frage);
  frage.querySelector('[data-ja]').addEventListener('click', () => { frage.style.display = 'none'; importiere(); });
  frage.querySelector('[data-nein]').addEventListener('click', () => { frage.style.display = 'none'; });

  /* Wischen wie auf dem iPhone */
  let x0 = null, y0 = 0;
  wurzel.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  wurzel.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) zeigeSeite(seite + (dx < 0 ? 1 : -1)); });

  farbeBis(pos); punkte(); zeigeSeite(seite); ansicht(pos);
  wehen(r);
}

function kette(l) {
  const glieder = [], offen = z.plan.exporte.slice();
  l.liste.forEach((t, i) => {
    glieder.push([z.erledigt[i] ? (z.erledigt[i].nach ? 'n' : 'd') : i === l.naechster && l.dran ? 't' : 'f', i + 1]);
    const nach = l.liste[i + 1];
    while (offen.length && (!nach || nach.tag > offen[0])) glieder.push(['x', offen.shift()]);
  });
  const pos = glieder.map((g, k) => { let s = k % 5; if (Math.floor(k / 5) % 2) s = 4 - s; return [35 + s * 70, 28 + Math.floor(k / 5) * 58]; });
  const linie = (p) => 'M' + p.map((a) => a.join(' ')).join('L');
  let o = '<path d="' + linie(pos) + '" fill="none" stroke="#dbe2ea" stroke-width="6" stroke-linejoin="round"></path>' + (l.n ? '<path d="' + linie(pos.slice(0, glieder.findIndex((g) => g[1] === l.n && g[0] !== 'x') + 1)) + '" fill="none" stroke="' + FA + '" stroke-width="6" stroke-linejoin="round"></path>' : '');
  const h = (f) => '<path d="M-9 .500L-3 6.500L10 -6" fill="none" stroke="' + f + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>';
  glieder.forEach(([s, i], k) => {
    const name = { d: 'Task ' + i + ': erledigt', n: 'Task ' + i + ': nachgetragen', t: 'Task ' + i + ': jetzt fällig', f: 'Task ' + i + ': offen', x: 'Export an Tag ' + i }[s];
    o += '<g role="img" aria-label="' + name + '" transform="translate(' + pos[k].join(' ') + ')">';
    if (s === 'd') o += '<circle r="22" fill="' + FA + '"></circle>' + h('#fff');
    else if (s === 'n') o += '<circle r="22" fill="#fff"></circle><circle r="20" fill="none" stroke="' + FA + '" stroke-width="3" stroke-dasharray="6 4"></circle>' + h(FA);
    else if (s === 't') o += '<circle r="23" fill="#ffc61a" stroke="' + NV + '" stroke-width="3"></circle><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="' + NV + '">' + i + '</text>';
    else if (s === 'f') o += '<circle r="21" fill="#fff" stroke="#8795a8" stroke-width="2"></circle><text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="' + GR + '">' + i + '</text>';
    else o += '<rect x="-20" y="-20" width="40" height="40" rx="10" fill="#fff" stroke="' + NV + '" stroke-width="2"></rect><path d="M0 -8v13m-6 -5l6 6l6 -6M-8 10h16" fill="none" stroke="' + NV + '" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"></path>';
    o += '</g>';
  });
  const hoehe = pos[pos.length - 1][1] + 28;
  return '<svg width="350" height="' + hoehe + '" viewBox="0 0 350 ' + hoehe + '" style="display:block;margin:0 auto">' + o + '</svg>';
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function streakSeite(l) {
  const erreicht = L.camps(z, l.liste);
  const fahnen = CAMPS.map(([c, name, wort, satz]) => {
    const da = erreicht.includes(c) && z.fahnen.includes(c);
    const tuch = da ? '<path class="tuch" d="M8 6c12 -5 24 5 40 0v24c-16 5 -28 -5 -40 0z" fill="' + FA + '"></path>' : '<path d="M8 6h40v24h-40z" fill="none" stroke="#8795a8" stroke-width="1.500" stroke-dasharray="4 3"></path>';
    return '<button type="button" data-flagge style="display:flex;width:100%;min-height:60px;align-items:center;gap:12px;margin:0 0 8px;padding:8px 12px;border:0;border-radius:12px;background:' + (da ? '#fdf0e8' : '#f3f5f8') + ';font:inherit;text-align:left"><svg aria-hidden="true" width="52" height="44" viewBox="0 0 52 44" style="flex:none;overflow:visible"><path d="M7 4V42" stroke="' + (da ? NV : '#8795a8') + '" stroke-width="3" stroke-linecap="round"></path>' + tuch + '</svg><span><span style="display:block;font-size:16px;line-height:21px;font-weight:800;color:' + (da ? NV : GR) + '">' + wort + '</span><span style="display:block;font-size:13px;line-height:18px;font-weight:500;color:' + GR + '">' + (da ? satz : name + (erreicht.includes(c) ? ': Fahne noch nicht gesetzt' : ': noch nicht erreicht')) + '</span></span></button>';
  }).join('');
  const h = (t) => '<h2 style="margin:0;font-size:18px;line-height:24px;font-weight:800">' + t + '</h2>';
  return '<div style="display:flex;justify-content:space-between;gap:12px;padding:12px 16px 10px"><div><p style="margin:0;font-size:19px;line-height:26px;font-weight:800">' + esc(z.plan.gewohnheit) + '</p><p style="margin:0;font-size:13px;line-height:18px;color:' + GR + '">' + esc(haeufig()) + '</p></div><p style="margin:0;text-align:right;font-size:13px;line-height:16px;color:' + GR + '"><strong style="display:block;font-size:26px;line-height:28px;font-weight:800;color:' + FA + '">' + l.n + '</strong>von ' + l.liste.length + '</p></div><div style="padding:4px 16px 6px">' + h('Deine Kette') + '</div>' + kette(l) + '<div style="padding:16px">' + h('Deine Fahnen') + '<div style="height:10px"></div>' + fahnen + '</div>';
}
function datenSeite(l) {
  const karte = (titel, text, knopf, attr, stil) => '<div style="margin:0 16px 12px;padding:14px;border-radius:14px;background:#eef2f6"><h2 style="margin:0;font-size:18px;line-height:23px;font-weight:800">' + titel + '</h2><p style="margin:4px 0 12px;font-size:13px;line-height:18px;font-weight:500;color:#41526a">' + text + '</p><button type="button" ' + attr + ' style="display:block;width:100%;height:48px;border-radius:12px;font:inherit;font-size:16px;font-weight:800;' + stil + '">' + knopf + '</button></div>';
  const e = z.plan.exporte.find((x) => !z.gesichert.includes(x));
  const faellig = e === undefined ? 'Alle vorgesehenen Exporte sind erledigt.' : 'Nächster fälliger Export: Tag ' + e + ', ' + wtagLang(L.plus(z.start, e - 1)) + '.';
  const fuss = z.wiederhergestellt ? 'Wurde wiederhergestellt aus Export, keine Abstürze sichtbar' : z.abstuerze ? 'Bisherige Abstürze: ' + z.abstuerze : '';
  return '<h1 style="margin:0;padding:14px 16px 12px;font-size:24px;line-height:30px;font-weight:800">Daten</h1>' + karte('Sicherung', faellig, 'Export starten', 'data-export-knopf', 'border:0;background:#1f7a3a;color:#fff') + karte('Neue Gewohnheit', 'Eine neue Importdatei ersetzt die aktuelle Gewohnheit. Der Aufstieg beginnt neu.', 'Importdatei laden', 'data-neu', 'border:2px solid ' + NV + ';background:#fff;color:' + NV) + '<button type="button" data-herstellen style="display:flex;margin:0 auto;height:44px;padding:0 12px;align-items:center;gap:6px;border:0;background:none;font:inherit;font-size:13px;font-weight:600;color:' + GR + '"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="' + GR + '" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 7a6 6 0 1 1 -.400 3.500"></path><path d="M2.500 3.500v4h4"></path><path d="M9 6v3.500l2.500 1.500"></path></svg>Backup wiederherstellen</button><div style="margin:4px 16px 12px;padding:14px;border-radius:14px;background:#eef2f6;display:flex;justify-content:space-between;align-items:center;gap:12px"><h2 style="margin:0;font-size:18px;line-height:23px;font-weight:800">App Version</h2><p data-version style="margin:0;font-size:18px;font-weight:800">' + VERSION + '</p></div>' + (fuss ? '<p style="margin:4px 16px 12px;text-align:center;font-size:12px;color:' + GR + '">' + fuss + '</p>' : '');
}
function zielSeite(l) {
  const t = document.getElementById('t-ziel').content.cloneNode(true), d = document.createElement('div');
  d.appendChild(t);
  const p = d.querySelectorAll('h1 ~ p');
  p[0].textContent = l.n + ' von ' + l.liste.length + ' Terminen';
  p[1].textContent = 'Vom ' + tagMonat(z.start) + ' bis ' + tagMonat(L.plus(z.start, 69));
  const k = [...d.querySelectorAll('button')].filter((b) => !b.hasAttribute('data-hissen'));
  k[0].setAttribute('data-export-knopf', ''); k[1].setAttribute('data-neu', '');
  if (z.fahnen.includes(70)) {
    d.querySelector('[data-hoch]').style.transform = 'translateY(0)'; d.querySelector('[data-weh]').classList.add('weht'); d.querySelector('[data-hissen]').style.display = 'none';
  }
  return d.innerHTML;
}

function abgleich() {
  const liste = L.termine(z.plan, z.start), w = 375, h = groesse === 'se' ? 667 : 812, oben = groesse === 'se' ? 20 : 45;
  const zeilen = z.abgleich.termine.map((i) => '<label style="display:flex;gap:12px;align-items:center;margin:0 0 8px;padding:12px;border-radius:12px;background:#eef2f6"><input type="checkbox" value="' + i + '" style="width:24px;height:24px;flex:none;accent-color:#1f7a3a"><span><span style="display:block;font-size:15px;line-height:20px;font-weight:800">' + esc(liste[i].aufgabe) + '</span><span style="display:block;font-size:13px;line-height:18px;color:' + GR + '">' + wtagLang(liste[i].von) + ' bis ' + wtagLang(liste[i].bis) + '</span></span></label>').join('');
  const d = document.createElement('div');
  d.style.cssText = 'position:relative;overflow:hidden;width:' + w + 'px;height:' + h + 'px;display:flex;flex-direction:column;box-sizing:border-box;padding:' + (oben + 16) + 'px 16px ' + (groesse === 'se' ? 16 : 36) + 'px;background:#fff;color:' + NV;
  d.innerHTML = '<h1 style="margin:0 0 8px;font-size:24px;line-height:30px;font-weight:800">Seit deinem Export</h1><p style="margin:0 0 14px;font-size:14px;line-height:20px">Hake ab, was du seit dem ' + tagMonat(z.abgleich.seit) + ' erledigt hast. Das geht nur dieses eine Mal. Nicht abgehakte Termine gelten als versäumt.</p><div style="flex:1;min-height:0;overflow-y:auto">' + zeilen + '</div><button type="button" style="flex:none;width:100%;height:52px;margin-top:8px;border:0;border-radius:12px;background:#1f7a3a;color:#fff;font:inherit;font-size:17px;font-weight:800">Übernehmen</button>';
  buehne.replaceChildren(d); skaliere(w, h);
  d.querySelector('button').addEventListener('click', () => { L.gleicheAb(z, [...d.querySelectorAll('input:checked')].map((e) => +e.value), heute()); speichere(); male(); });
}

function male() {
  passe(); letzterTag = heute();
  if (!z) return willkommen();
  if (z.abgleich) return abgleich();
  if (z.start) { L.pruefe(z, heute()); speichere(); }
  if (z.absturz && !z.start) return absturz();
  if (!z.start) return start();
  if (z.start > heute()) return warten();
  haupt();
}

z = lade();
male();
let breite = window.innerWidth;
window.addEventListener('resize', () => { if (window.innerWidth !== breite) { breite = window.innerWidth; male(); } else skaliere(W, H); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && letzterTag !== heute()) { meldung = ''; male(); } });
setInterval(() => { if (!document.hidden && letzterTag !== heute()) { meldung = ''; male(); } }, 60000);
if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('./sw.js');
})();
