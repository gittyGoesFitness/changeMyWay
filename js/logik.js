/* Change My Way: Regeln ohne Oberflaeche. Datum = ISO-Text "JJJJ-MM-TT". */
(function (w) {
'use strict';
const T = 864e5, LAGER = [0, 16, 35, 52, 70];
const zeit = (s) => Date.parse(s + 'T00:00:00Z');
const plus = (s, n) => new Date(zeit(s) + n * T).toISOString().slice(0, 10);
const diff = (a, b) => Math.round((zeit(b) - zeit(a)) / T);
const WT = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const wtag = (s) => new Date(zeit(s)).getUTCDay();

function liesImport(text) {
  const zeilen = String(text).replace(/^\uFEFF/, '').split(/\r?\n/).filter((z) => z.trim());
  const kopf = (zeilen.shift() || '').split(';').map((x) => x.trim());
  const sp = (n) => { const i = kopf.indexOf(n); if (i < 0) throw new Error('Spalte fehlt: ' + n); return i; };
  const [g, h, art, teil, auf, von, bis, tag] = ['Gewohnheit', 'Häufigkeit', 'Art', 'Teil', 'Aufgabe', 'Von', 'Bis', 'Tag'].map(sp);
  const plan = { gewohnheit: '', haeufigkeit: '', teile: [], exporte: [] };
  for (const z of zeilen) {
    const f = z.split(';').map((x) => x.trim());
    plan.gewohnheit = f[g]; plan.haeufigkeit = f[h];
    if (f[art] === 'Export') { const t = +f[tag]; if (!(t >= 1 && t <= 70)) throw new Error('Exporttag ungültig'); plan.exporte.push(t); continue; }
    if (f[art] !== 'Aufgabe') throw new Error('Unbekannte Art: ' + f[art]);
    const v = WT.indexOf(f[von]), b = WT.indexOf(f[bis]);
    if (v < 0 || b < 0 || !f[auf]) throw new Error('Aufgabe unvollständig');
    let t = plan.teile.find((x) => x.nr === f[teil]);
    if (!t) { t = { nr: f[teil], aufgabe: f[auf], von: v, bis: b, anzahl: 0 }; plan.teile.push(t); }
    t.anzahl++;
  }
  if (!plan.gewohnheit || !plan.teile.length) throw new Error('Die Datei enthält keine Aufgaben.');
  plan.exporte.sort((a, b) => a - b);
  return plan;
}

/* Termine ab Starttag: je Teil die ersten "anzahl" Zeitfenster, angebrochene zaehlen mit. */
function termine(plan, start) {
  const ende = plus(start, 69), alle = [];
  for (const t of plan.teile) {
    const laenge = (t.bis - t.von + 7) % 7;
    let v = plus(start, -((wtag(start) - t.von + 7) % 7)), n = 0;
    while (n < t.anzahl && v <= ende) {
      const b = plus(v, laenge);
      if (b >= start) {
        const a = v < start ? start : v, e = b > ende ? ende : b;
        alle.push({ aufgabe: t.aufgabe, von: a, bis: e, tag: diff(start, e) + 1, teil: t.nr }); n++;
      }
      v = plus(v, 7);
    }
  }
  alle.sort((x, y) => x.bis.localeCompare(y.bis) || x.von.localeCompare(y.von) || String(x.teil).localeCompare(String(y.teil)));
  return alle;
}

const neu = (plan, quelle) => ({ plan, quelle, start: null, erledigt: {}, fahnen: [], gesichert: [], abstuerze: 0, bester: -1, wiederhergestellt: false, absturz: null, nachAbsturz: false, gesehen: false });

const tagNr = (z, heute) => diff(z.start, heute) + 1;
const zahl = (z) => Object.keys(z.erledigt).length;
const abschnitt = (tag) => (tag <= 35 ? 'a' : tag <= 52 ? 'b' : 'c');
const FREI = { a: 2, b: 1, c: 0 };
function frei(z, liste, tag) {
  const a = abschnitt(tag);
  const benutzt = Object.entries(z.erledigt).filter(([i, e]) => e.nach && liste[i] && abschnitt(liste[i].tag) === a).length;
  return FREI[a] - benutzt;
}
/* Camp erreicht: so viele Termine geschafft, wie bis zum Camp-Tag faellig sind. */
function camps(z, liste) {
  if (!z.start) return [];
  const n = zahl(z);
  return LAGER.filter((c) => c === 0 || (c === 70 ? n >= liste.length : n >= liste.filter((t) => t.tag <= c).length && n > 0));
}

function absturz(z, liste, i) {
  const c = camps(z, liste);
  z.bester = Math.max(z.bester, c.length ? c[c.length - 1] : 0);
  z.abstuerze++;
  z.absturz = { aufgabe: liste[i].aufgabe, bis: liste[i].bis };
  z.erledigt = {}; z.fahnen = []; z.gesichert = []; z.start = null;
}

/* Prueft versaeumte Termine. Veraendert z bei Absturz. */
function pruefe(z, heute) {
  if (!z.plan || !z.start || z.abgleich || heute < z.start) return { offen: null };
  const liste = termine(z.plan, z.start);
  let ausgerutscht = null;
  const schon = { a: 0, b: 0, c: 0 };
  for (let i = 0; i < liste.length; i++) {
    const t = liste[i];
    if (z.erledigt[i] || t.bis >= heute) continue;
    const a = abschnitt(t.tag), naechster = liste[i + 1];
    schon[a]++;
    if (schon[a] > frei(z, liste, t.tag) || (naechster && heute > naechster.bis)) { absturz(z, liste, i); return { offen: null, gestuerzt: true }; }
    if (ausgerutscht === null) ausgerutscht = i;
  }
  return { offen: ausgerutscht };
}

/* Was ist jetzt zu tun? */
function lage(z, heute) {
  const liste = termine(z.plan, z.start), p = pruefe(z, heute), n = zahl(z), tag = tagNr(z, heute);
  let naechster = p.offen;
  if (naechster === null) { const i = liste.findIndex((t, k) => !z.erledigt[k] && t.bis >= heute); naechster = i < 0 ? null : i; }
  const dran = naechster !== null && liste[naechster].von <= heute;
  const exportFaellig = z.plan.exporte.find((e) => tag >= e && !z.gesichert.includes(e));
  const ziel = n >= liste.length;
  return { liste, n, tag, naechster, dran, ausgerutscht: p.offen !== null, exportFaellig: exportFaellig === undefined ? null : exportFaellig, ziel };
}

function hake(z, heute) {
  const l = lage(z, heute);
  if (!z.start || !l.dran) return false;
  z.erledigt[l.naechster] = { am: heute, nach: l.liste[l.naechster].bis < heute };
  z.nachAbsturz = z.nachAbsturz && zahl(z) < 1;
  return true;
}

function brichAuf(z, start) { z.start = start; z.nachAbsturz = z.abstuerze > 0 && !!z.absturz; z.absturz = null; }

function exportiere(z, heute) {
  const r = ['ChangeMyWay-Export;1', 'Exportiert;' + heute, 'Starttag;' + (z.start || ''), 'Bester;' + z.bester];
  for (const [i, e] of Object.entries(z.erledigt)) r.push(['Erledigt', i, e.am, e.nach ? 1 : 0].join(';'));
  for (const c of z.fahnen) r.push('Fahne;' + c);
  for (const e of z.gesichert) r.push('Sicherung;' + e);
  r.push('Plan', z.quelle.replace(/^\uFEFF/, '').trim());
  return r.join('\r\n') + '\r\n';
}

function stelleWiederHer(text, heute) {
  const zeilen = String(text).replace(/^\uFEFF/, '').split(/\r?\n/);
  if ((zeilen[0] || '').split(';')[0] !== 'ChangeMyWay-Export') throw new Error('Das ist keine Sicherung von Change My Way.');
  const p = zeilen.indexOf('Plan');
  if (p < 0) throw new Error('Die Sicherung ist unvollständig.');
  const quelle = zeilen.slice(p + 1).join('\n').trim();
  const z = neu(liesImport(quelle), quelle);
  const datum = /^\d{4}-\d{2}-\d{2}$/;
  let exportiert = null;
  for (const zeile of zeilen.slice(1, p)) {
    const f = zeile.split(';');
    if (f[0] === 'Exportiert' && datum.test(f[1])) exportiert = f[1];
    if (f[0] === 'Starttag' && datum.test(f[1])) z.start = f[1];
    if (f[0] === 'Bester') z.bester = +f[1];
    if (f[0] === 'Erledigt' && datum.test(f[2])) z.erledigt[+f[1]] = { am: f[2], nach: f[3] === '1' };
    if (f[0] === 'Fahne') z.fahnen.push(+f[1]);
    if (f[0] === 'Sicherung') z.gesichert.push(+f[1]);
  }
  z.wiederhergestellt = true;
  /* Termine, die erst seit dem Export abgelaufen sind, darf man einmal selbst abhaken. */
  if (z.start && exportiert && heute) {
    const offen = termine(z.plan, z.start).map((t, i) => (!z.erledigt[i] && t.bis >= exportiert && t.bis < heute ? i : -1)).filter((i) => i >= 0);
    if (offen.length) z.abgleich = { seit: exportiert, termine: offen };
  }
  return z;
}

function gleicheAb(z, gewaehlt, heute) {
  if (!z.abgleich) return;
  for (const i of gewaehlt) if (z.abgleich.termine.includes(i)) z.erledigt[i] = { am: heute, nach: false };
  delete z.abgleich;
}

const L = { LAGER, plus, diff, wtag, WT, liesImport, termine, neu, tagNr, zahl, frei, camps, pruefe, lage, hake, brichAuf, exportiere, stelleWiederHer, gleicheAb };
if (typeof module !== 'undefined') module.exports = L; else w.Logik = L;
})(typeof window !== 'undefined' ? window : globalThis);
