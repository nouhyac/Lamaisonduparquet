// Données partagées entre le site client Pizza Ben (index.html) et l'espace équipe (gestion.js).
// Démo : l'état vit dans le navigateur (localStorage) et se synchronise entre onglets
// (BroadcastChannel). La version livrée utilisera une base de données en ligne.
(function () {
  // Carte Pizza Ben, recopiée de l'ardoise du comptoir (prix les plus récents) et du flyer (pizzas, Mega)
  // Visuels : illustrations (pas encore de photos du restaurant). Sans image : vignette graphique.
  var P = [];
  function add(cat, pre, L) { L.forEach(function (x, i) { P.push({ id: pre + i, cat: cat, nom: x[0], desc: x[1], img: x[3] ? 'img3d/' + x[3] + '.webp' : 'img/v-' + pre + i + '.svg', prix: x[2], tags: x[4] || [] }); }); }
  add('Sandwichs', 's', [
    ['Sandwich Frite', 'Baguette, frites croustillantes, sauce au choix', 100, '', ['veg']],
    ['Frite omelette', 'Baguette, frites et omelette, sauce au choix', 150, '', ['veg']],
    ['Sandwich Escalope', 'Baguette, escalope de poulet, frites, sauce au choix', 300, 'sw-escalope'],
    ['Sandwich Poulet mariné', 'Baguette, poulet mariné grillé, frites, sauce au choix', 300, 'sw-marine'],
    ['Sandwich Viande hachée', 'Baguette, viande hachée, frites, sauce au choix', 300, 'sw-viande'],
    ['Sandwich Kebda', 'Baguette, foie (kebda) sauté, frites, sauce au choix', 350, 'sw-kebda', ['top']],
    ["Sandwich M'guergues", 'Baguette, merguez grillées, frites, sauce au choix', 300, 'sw-merguez', ['epice']],
    ['Sandwich Chips', 'Baguette, chips, sauce au choix', 200, '', ['veg']],
    ['Burger', 'Pain burger, steak, fromage, crudités', 200, 'burger'],
    ['Shawarma', 'Pain roulé, shawarma, crudités, sauce', 300, ''],
    ['Fajitas', 'Tortilla, poulet, poivrons, oignons', 350, '']
  ]);
  add('Tacos', 'x', [
    ['Tacos Poulet', 'Galette grillée, poulet, frites, sauce fromagère', 450, 'tacos-poulet', ['top']],
    ['Tacos Viande hachée', 'Galette grillée, viande hachée, frites, sauce fromagère', 450, 'tacos-viande'],
    ['Tacos Kebda', 'Galette grillée, kebda, frites, sauce fromagère', 500, 'tacos-kebda']
  ]);
  add('Pizzas', 'p', [
    ['Pizza Poulet', 'Sauce tomate, fromage, poulet', 300, 'pz-poulet'],
    ['Pizza Viande hachée', 'Sauce tomate, fromage, viande hachée', 300, 'pz-viande'],
    ['Pizza Thon', 'Sauce tomate, fromage, thon', 300, 'pz-thon', ['mer']],
    ['Pizza Merguez', 'Sauce tomate, fromage, merguez', 300, 'pz-merguez', ['epice']],
    ['Pizza 3 fromages', 'Sauce tomate, trois fromages fondus', 500, 'pz-3fromages', ['fromage', 'veg']]
  ]);
  // Mega : 4 prix sur le flyer (800 / 1000 / 1200 / 1500 DA). Noms des tailles à confirmer avec Pizza Ben.
  P.push({ id: 'm0', cat: 'Mega', nom: 'Pizza Mega', desc: 'La grande pizza à partager, en 4 tailles', img: 'img3d/pz-mega.webp', tailles: [['Taille 1', 800], ['Taille 2', 1000], ['Taille 3', 1200], ['Taille 4', 1500]], tags: ['top'] });
  add('Plats', 'a', [
    ['Plat Poulet mariné', 'Poulet mariné grillé, servi en assiette', 500, ''],
    ['Plat Viande', 'Viande grillée, servie en assiette', 500, ''],
    ['Plat Escalope', 'Escalope de poulet, servie en assiette', 450, ''],
    ['Plat Shawarma', 'Shawarma, servi en assiette', 450, ''],
    ['Plat Kebda', 'Foie (kebda) sauté, servi en assiette', 500, ''],
    ['Plat Mélange', 'Un peu de tout : poulet, viande, kebda', 600, '', ['top']]
  ]);
  // Sauces proposées (option gratuite, à confirmer avec le restaurant)
  var SAUCES = ['Mayonnaise', 'Ketchup', 'Harissa', 'Algérienne', 'Blanche'];

  // ----- Stockage + synchronisation -----
  function lire(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function ecrire(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var canal = null; try { canal = new BroadcastChannel('pb'); } catch (e) {}
  var abonnes = [];
  function signaler(type) { if (canal) try { canal.postMessage(type); } catch (e) {} setTimeout(function () { notifier(type); }, 0); }
  function surChangement(fn) { abonnes.push(fn); }
  function notifier(t) { abonnes.forEach(function (f) { f(t); }); }
  if (canal) canal.onmessage = function (e) { notifier(e.data); };
  window.addEventListener('storage', function (e) { if (e.key && e.key.indexOf('pb-') === 0) notifier(e.key); });

  // Prix et disponibilités modifiés depuis le back-office
  function menu() {
    var dispo = lire('pb-dispo', {}), prix = lire('pb-prix', {}), C = lire('pb-carte', null) || P;
    return C.map(function (p) {
      var q = JSON.parse(JSON.stringify(p));
      if (prix[p.id]) { if (q.tailles) q.tailles.forEach(function (t, i) { if (prix[p.id][i] != null) t[1] = prix[p.id][i]; }); else if (prix[p.id][0] != null) q.prix = prix[p.id][0]; }
      if (q.tailles) q.prix = q.tailles[0][1];
      q.dispo = dispo[p.id] !== false;
      var pr = lire('pb-promo', null);
      if (pr && pr.actif && pr.plat === p.id && pr.remise) { q.promo = pr.remise; q.avant = q.prix; var k = 1 - pr.remise / 100; if (q.tailles) { q.tailles.forEach(function (t) { t[1] = Math.round(t[1] * k / 10) * 10; }); q.prix = q.tailles[0][1]; } else q.prix = Math.round(q.prix * k / 10) * 10; }
      return q;
    });
  }

  // Commandes d'exemple : la journée a déjà commencé quand on ouvre la démo
  function amorcer() {
    if (lire('pb-mode', 'demo') === 'prod') { if (!lire('pb-cmds', null)) { ecrire('pb-cmds', []); ecrire('pb-no', 1); } return; }
    if (lire('pb-v', 0) !== 2) { ['pb-cmds', 'pb-no', 'pb-dispo', 'pb-prix', 'pb-recep', 'pb-service', 'pb-z', 'pb-charges', 'pb-promo', 'pb-config'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); ecrire('pb-v', 2); }
    if (lire('pb-cmds', null)) return;
    var now = Date.now(), d = new Date(); d.setHours(11, 10, 0, 0); if (d.getTime() > now - 60 * 60000) d.setDate(d.getDate() - 1);
    var base = d.getTime(), cmds = [], no = 1;
    var modes = ['emporter', 'livraison', 'livraison'], noms = ['Amine', 'Sara', 'Karim', 'Lina', 'Yacine', 'Nour', 'Rayan', 'Inès', 'Walid', 'Meriem'];
    var choix = [['s5', 0], ['x0', 0], ['p0', 0], ['m0', 1], ['s2', 0], ['p3', 0], ['a5', 0], ['s0', 0], ['x2', 0], ['p4', 0], ['s8', 0], ['a0', 0], ['m0', 2], ['x1', 0]];
    var M = P.map(function (p) { var q = JSON.parse(JSON.stringify(p)); if (q.tailles) q.prix = q.tailles[0][1]; return q; });
    var span = Math.max(30, Math.min(600, (now - base) / 60000 - 25));
    for (var k = 0; k < 26; k++) {
      var t = base + (span * (k / 26) + (k * 7) % 11) * 60000;
      var lignes = [], n = 1 + (k % 3);
      for (var j = 0; j < n; j++) {
        var c = choix[(k * 5 + j * 3) % choix.length], p = M.find(function (x) { return x.id === c[0]; });
        var ti = p.tailles ? Math.min(c[1], p.tailles.length - 1) : -1;
        lignes.push({ id: p.id, nom: p.nom, det: ti >= 0 ? [p.tailles[ti][0]] : [], px: ti >= 0 ? p.tailles[ti][1] : p.prix, q: 1 + ((k + j) % 4 === 0 ? 1 : 0) });
      }
      cmds.push({ no: no++, resto: 'ben', t: t, mode: modes[k % 3], table: String(1 + (k % 12)), heure: 'Dès que possible', adresse: 'Cité 1200 logements, bât. 4', zone: CONF0.zones[k % 4][0], frais: CONF0.zones[k % 4][1], eta: CONF0.zones[k % 4][2], dest: [CONF0.zones[k % 4][4], CONF0.zones[k % 4][5]], adr: { cite: 'Cité 1200 logements', bat: '4', etage: '2', repere: 'À côté de la pharmacie' }, nom: noms[k % noms.length], tel: '05' + (50 + k % noms.length) + ' 12 34 56', lignes: lignes, total: lignes.reduce(function (a, l) { return a + l.px * l.q; }, 0), st: 'fin', fin: t + (9 + k % 7) * 60000, paye: true, pay: ['especes', 'baridimob', 'especes', 'baridimob'][k % 4] });
    }
    cmds.forEach(function (c) { if (c.mode === 'livraison') { c.livreur = ['sofiane', 'bilal', 'hamza'][Math.floor(c.no / 3) % 3]; c.livree = c.fin + (c.eta || 20) * 60000 * (0.85 + (c.no % 5) / 20); c.total += c.frais || 0; } else { c.zone = ''; c.frais = 0; delete c.dest; delete c.adr; } });
    function cmd(st, mode, il, lignes, nom, resto) { var l = lignes.map(function (x) { var p = M.find(function (y) { return y.id === x[0]; }); var ti = p.tailles ? x[1] : -1; return { id: p.id, nom: p.nom, det: (ti >= 0 ? [p.tailles[ti][0]] : []).concat(x[2] ? [x[2]] : []), px: (ti >= 0 ? p.tailles[ti][1] : p.prix) , q: x[3] || 1 }; }); cmds.push({ no: no++, resto: resto, t: now - il * 60000, mode: mode, table: '3', heure: 'Dans 15 min', adresse: 'Cité 1200 logements, bât. 4, 2e étage', zone: CONF0.zones[0][0], frais: mode === 'livraison' ? CONF0.zones[0][1] : 0, eta: CONF0.zones[0][2], dest: [CONF0.zones[0][4], CONF0.zones[0][5]], adr: { cite: 'Cité 1200 logements', bat: '4', etage: '2e', repere: 'En face de la boulangerie' }, nom: nom, tel: '0661 22 33 44', lignes: l, total: l.reduce(function (a, x) { return a + x.px * x.q; }, 0) + (mode === 'livraison' ? CONF0.zones[0][1] : 0), st: st, four: st === 'prep' ? now - 50000 : null }); }
    cmd('prete', 'emporter', 11, [['p0', 0], ['s5', 0]], 'Sara', 'ben');
    cmd('prep', 'emporter', 4, [['x0', 0, 'Sauce algérienne'], ['s2', 0, 'Harissa']], 'Amine', 'ben');
    cmd('nouv', 'livraison', 1, [['m0', 1, false], ['a5', 0, false, 2]], 'Karim', 'ben');
    // Une livraison déjà en route, pour voir le suivi sur le plan
    var lr = M.filter(function (y) { return y.id === 'x2' || y.id === 'p4'; }), now2 = Date.now();
    cmds.push({ no: no++, resto: 'ben', t: now2 - 24 * 60000, mode: 'livraison', table: '', heure: 'Dès que possible', adresse: 'Cité des 500 logements, bât. B3, 4e étage', zone: CONF0.zones[2][0], frais: CONF0.zones[2][1], eta: CONF0.zones[2][2], dest: [CONF0.zones[2][4] + 0.002, CONF0.zones[2][5] + 0.003], adr: { cite: 'Cité des 500 logements', bat: 'B3', etage: '4e', repere: 'Derrière la mosquée', note: 'Sonner deux fois' }, nom: 'Lina', tel: '0770 45 12 98', lignes: lr.map(function (p) { var ti = p.tailles ? 0 : -1; return { id: p.id, nom: p.nom, det: ti >= 0 ? [p.tailles[0][0]] : [], px: ti >= 0 ? p.tailles[0][1] : p.prix, q: 1 }; }), st: 'fin', four: now2 - 19 * 60000, fin: now2 - 8 * 60000, livreur: 'bilal' });
    cmds[cmds.length - 1].total = cmds[cmds.length - 1].lignes.reduce(function (a, x) { return a + x.px; }, 0) + CONF0.zones[2][1];
    ecrire('pb-cmds', cmds); ecrire('pb-no', no);
  }

  // Les deux restaurants (bio Instagram)
  // Configuration de l'établissement, modifiable par le gérant (Réglages › Établissement)
  var CONF0 = {
    nom: 'Pizza Ben', slogan: 'Le bon goût à chaque bouchée !', insta: '', tiktok: 'benhaouakarim',
    // Ouvert de 10h à 3h du matin (ferm = 27 : le lendemain à 3h)
    restos: [{ id: 'ben', nom: 'Pizza Ben', ouv: 10, ferm: 27, tel: '0550 52 69 87', tel2: '', adresse: 'Adresse à confirmer' }],
    cats: ['Sandwichs', 'Tacos', 'Pizzas', 'Mega', 'Plats'],
    // Zones de livraison par distance (frais, trajet, minimum : exemples à confirmer, modifiables par le gérant)
    // [zone, frais DA, trajet en min, minimum de commande DA, position sur le plan, position sur le plan]
    zones: [['Quartier (moins de 1 km)', 100, 10, 0, 36.00907, 3.0066], ['De 1 à 3 km', 200, 15, 0, 36.00926, 2.97499], ['De 3 à 6 km', 300, 25, 800, 35.99137, 3.04057], ['De 6 à 10 km', 400, 35, 1200, 35.98856, 2.94622]],
    offerte: 0, offerteMax: 0, pos: [36, 3], rip: '', sauces: SAUCES,
    pins: { gerant: '0328', cuisine: '1111', caisse: '2222', livreur: '3333' }
  };
  function config() { var c = lire('pb-config', null) || {}, o = JSON.parse(JSON.stringify(CONF0)); for (var k in c) if (c[k] != null) o[k] = c[k]; for (var q in CONF0.pins) if (!o.pins[q]) o.pins[q] = CONF0.pins[q];
    o.zones = (o.zones || []).map(function (z) { var b = CONF0.zones.filter(function (x) { return x[0] === z[0]; })[0] || []; return [z[0], +z[1] || 0, +(z[2] || b[2] || 30), +(z[3] != null ? z[3] : (b[3] || 0)), z[4] != null ? z[4] : (b[4] != null ? b[4] : null), z[5] != null ? z[5] : (b[5] != null ? b[5] : null)]; });
    if (o.offerteMax == null) o.offerteMax = CONF0.offerteMax; if (!o.pos) o.pos = CONF0.pos; return o; }
  function heure(n) { n = n % 24; return (n < 10 ? '0' : '') + n + 'h'; }
  var RESTOS = [], CATS = [];
  function appliquerConfig() {
    var c = config(); RESTOS.length = 0; CATS.length = 0;
    c.restos.forEach(function (r) { RESTOS.push({ id: r.id, nom: r.nom, ouv: +r.ouv, ferm: +r.ferm, tel: r.tel, tel2: r.tel2 || '', adresse: r.adresse || r.nom, h: heure(+r.ouv).replace(/^0/, '') + ' – ' + heure(+r.ferm), maps: 'https://www.google.com/maps/search/' + encodeURIComponent(c.nom + ' ' + (r.adresse || r.nom)) }); });
    c.cats.forEach(function (x) { CATS.push(x); });
  }
  appliquerConfig();
  abonnes.push(function (t) { if (t === 'pb-config') appliquerConfig(); });
  function ouvert(r, d) { d = d || new Date(); var h = d.getHours() + d.getMinutes() / 60; return (h >= r.ouv && h < Math.min(24, r.ferm)) || (r.ferm > 24 && h < r.ferm - 24); }
  function resto(id) { return RESTOS.find(function (r) { return r.id === id; }) || RESTOS[0]; }
  // Réception des commandes : le restaurant choisit ses canaux (back-office › Réception)
  var RECEP0 = { ecran: true, bons: true, copies: 2, format: '80', whatsapp: true, sms: false, email: false, emailAdr: 'commandes@pizzaben.dz', caisse: 'csv', webhook: '', acceptation: 'manuelle', clientWa: true };
  function reception() { var r = lire('pb-recep', {}); var o = {}; for (var k in RECEP0) o[k] = r[k] === undefined ? RECEP0[k] : r[k]; return o; }
  function texteBon(c) {
    var r = resto(c.resto), m = c.mode === 'place' ? 'Sur place · table ' + c.table : c.mode === 'emporter' ? 'À emporter · ' + c.heure : 'Livraison · ' + (c.zone ? c.zone + ', ' : '') + c.adresse + (c.adr && c.adr.repere ? ' (repère : ' + c.adr.repere + ')' : '') + (c.heure && c.heure !== 'Dès que possible' ? ' · ' + c.heure : '');
    return '🍕 *' + config().nom.toUpperCase() + ' · ' + r.nom.toUpperCase() + '*\nCommande *' + '#' + String(c.no).padStart(3, '0') + '* · ' + m + '\n\n' +
      c.lignes.map(function (l) { return l.q + '× ' + l.nom + (l.det.length ? ' (' + l.det.join(', ') + ')' : '') + ' · ' + (l.px * l.q) + ' DA'; }).join('\n') +
      (c.frais ? '\nLivraison · ' + c.frais + ' DA' : '') + '\n\n*Total : ' + c.total + ' DA* · ' + (c.mode === 'livraison' ? 'paiement à la livraison' : 'paiement au comptoir') + '\nClient : ' + c.nom + ' · ' + c.tel;
  }
  function lienWa(tel, txt) { var n = String(tel).replace(/\D/g, '').replace(/^0/, '213'); return 'https://wa.me/' + n + '?text=' + encodeURIComponent(txt); }
  // Service en cours, réglé depuis la cuisine : commandes en ligne ouvertes ou en pause, temps d'attente annoncé
  function service() { var s = lire('pb-service', {}); var o = {}; RESTOS.forEach(function (r) { var x = s[r.id] || {}; o[r.id] = { pause: !!x.pause, attente: x.attente || 20 }; }); return o; }
  // ----- Livraison : livreurs, plan des zones, suivi -----
  var LIVREURS = [['sofiane', 'Sofiane', '0770 11 22 33'], ['bilal', 'Bilal', '0550 44 55 66'], ['hamza', 'Hamza', '0661 77 88 99']];
  function livreur(id) { return LIVREURS.filter(function (l) { return l[0] === id; })[0] || ['', '', '']; }
  function zone(nom) { return config().zones.filter(function (z) { return z[0] === nom; })[0] || null; }
  // Plan stylisé de l'Est algérois (projection simple, à l'échelle) : 1000 × 525
  var BOX = { lo0: 2.88, lo1: 3.12, la0: 35.95, la1: 36.05 };
  function xy(la, lo) { return [Math.round((lo - BOX.lo0) / (BOX.lo1 - BOX.lo0) * 1000), Math.round((BOX.la1 - la) / (BOX.la1 - BOX.la0) * 525)]; }
  // Avancement d'une livraison : départ (c.fin), durée prévue (c.eta min) ; position GPS réelle si le livreur la partage
  function suiviLiv(c) {
    if (c.mode !== 'livraison') return null;
    var eta = (c.eta || 25) * 60000;
    if (c.livree) return { etat: 'livree', prog: 1, arrivee: c.livree };
    if (c.st === 'fin' && c.livreur) return { etat: 'route', prog: Math.max(0.03, Math.min(0.96, (Date.now() - (c.fin || Date.now())) / eta)), arrivee: (c.fin || Date.now()) + eta, gps: c.gps || null };
    return { etat: 'cuisine', prog: 0, arrivee: null };
  }
  function courbe(a, b, t) { var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.max(30, Math.abs(b[0] - a[0]) * .18); var u = 1 - t; return [u * u * a[0] + 2 * u * t * mx + t * t * b[0], u * u * a[1] + 2 * u * t * my + t * t * b[1]]; }
  // o : { zones: true (points cliquables), sel: nom de zone, cmds: [commandes à tracer], noms: true (étiquettes), titre }
  function carte(o) {
    o = o || {}; var C = config(), P = xy(C.pos[0], C.pos[1]), sea = null;
    var vb = [0, 0, 1000, 525];
    if (o.zoom) { var pts = [P]; (o.cmds || []).forEach(function (c) { var d = c.dest || (zone(c.zone) ? [zone(c.zone)[4], zone(c.zone)[5]] : null); if (d && d[0] != null) pts.push(xy(d[0], d[1])); if (c.gps) pts.push(xy(c.gps[0], c.gps[1])); });
      if (o.sel && zone(o.sel) && zone(o.sel)[4] != null) pts.push(xy(zone(o.sel)[4], zone(o.sel)[5]));
      var x0 = Math.min.apply(null, pts.map(function (q) { return q[0]; })), x1 = Math.max.apply(null, pts.map(function (q) { return q[0]; })), y0 = Math.min.apply(null, pts.map(function (q) { return q[1]; })), y1 = Math.max.apply(null, pts.map(function (q) { return q[1]; }));
      var w = Math.max(260, (x1 - x0) + 160), h = w * 0.62; if ((y1 - y0) + 140 > h) { h = (y1 - y0) + 140; w = h / 0.62; }
      var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 - h * 0.06; vb = [Math.round(Math.max(0, Math.min(1000 - w, cx - w / 2))), Math.round(Math.max(0, Math.min(525 - h, cy - h / 2))), Math.round(Math.min(1000, w)), Math.round(Math.min(525, h))]; }
    var k = Math.max(0.42, vb[2] / 1000) / (o.zoom ? 0.62 : 1);
    var s = '<svg class="plan" viewBox="' + vb.join(' ') + '" role="' + (o.zones ? 'group' : 'img') + '" aria-label="' + (o.titre || 'Plan des zones de livraison') + '"><rect width="1000" height="525" fill="#1E1714"/>' +
      [250, 175, 115, 55].map(function (r, n) { return '<circle cx="' + P[0] + '" cy="' + P[1] + '" r="' + r + '" fill="' + ['#251C18', '#2A201B', '#30241E', '#382A22'][n] + '" stroke="#4A382D" stroke-width="2" stroke-dasharray="4 8"/>'; }).join('') +
      (o.zoom ? '' : ['1 km', '3 km', '6 km', '10 km'].map(function (x, n) { return '<text x="' + (P[0] + 6) + '" y="' + (P[1] - [55, 115, 175, 250][n] + 18) + '" font-size="13" fill="#A8917F" font-family="Oswald,sans-serif">' + x + '</text>'; }).join('')) +
    C.zones.forEach(function (z) { if (z[4] == null) return; var q = xy(z[4], z[5]), on = o.sel === z[0];
      if (o.zones) s += '<g class="pz" data-zone="' + z[0] + '" role="button" tabindex="0" aria-label="' + z[0] + ', livraison ' + z[1] + ' DA"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="20" fill="transparent"/>';
      s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (on ? 11 : o.zones ? 9 : 6) * k + '" fill="' + (on ? '#E3262B' : '#FFC529') + '" stroke="#1E1714" stroke-width="' + 2.5 * k + '" opacity="' + (on ? 1 : .75) + '"/>';
      if (o.noms || on) s += '<text x="' + q[0] + '" y="' + (q[1] + (on ? 32 : 20) * k) + '" text-anchor="middle" font-size="' + (on ? 26 : 13) * k + '" font-weight="700" fill="#FFF4E4" font-family="Oswald,sans-serif" paint-order="stroke" stroke="#1E1714" stroke-width="' + 4 * k + '">' + z[0] + '</text>';
      if (o.zones) s += '</g>'; });
    s += '<g transform="translate(' + P.join(',') + ') scale(' + k + ')"><circle r="19" fill="#E3262B" stroke="#FFC529" stroke-width="3"/><text y="7" text-anchor="middle" font-size="18">🍕</text><text y="40" text-anchor="middle" font-size="16" font-weight="800" fill="#FFC529" font-family="Oswald,sans-serif" paint-order="stroke" stroke="#1E1714" stroke-width="4">Pizza Ben</text></g>';
    (o.cmds || []).forEach(function (c) { var d = c.dest || (zone(c.zone) ? [zone(c.zone)[4], zone(c.zone)[5]] : null); if (!d || d[0] == null) return; var D = xy(d[0], d[1]), S = suiviLiv(c) || { prog: 0 };
      var M = [(P[0] + D[0]) / 2, (P[1] + D[1]) / 2 - Math.max(30, Math.abs(D[0] - P[0]) * .18)];
      s += '<path d="M' + P.join(',') + ' Q' + M.join(',') + ' ' + D.join(',') + '" fill="none" stroke="#FFC529" stroke-width="' + 5 * k + '" stroke-dasharray="' + 2 * k + ' ' + 12 * k + '" stroke-linecap="round"/>' +
        '<g transform="translate(' + D.join(',') + ') scale(' + k + ')"><path d="M0,0 C-14,-20 -14,-36 0,-36 C14,-36 14,-20 0,0Z" fill="#E3262B" stroke="#FFF4E4" stroke-width="2.5"/><circle cy="-25" r="5" fill="#FFF4E4"/></g>';
      if (S.etat === 'route' || S.etat === 'livree') { var g = S.gps ? xy(S.gps[0], S.gps[1]) : courbe(P, D, S.prog); s += '<g class="scoot" transform="translate(' + Math.round(g[0]) + ',' + Math.round(g[1]) + ') scale(' + k + ')"><circle r="22" fill="#FFF4E4" stroke="#E3262B" stroke-width="3"/><text y="8" text-anchor="middle" font-size="24">' + (S.etat === 'livree' ? '✅' : '🛵') + '</text>' + (o.noms && c.no ? '<text y="-28" text-anchor="middle" font-size="15" font-weight="800" fill="#FFC529" font-family="Oswald,sans-serif" paint-order="stroke" stroke="#1E1714" stroke-width="4">#' + String(c.no).padStart(3, '0') + '</text>' : '') + '</g>'; } });
    return s + '</svg>';
  }
  window.IMS = {
    LIVREURS: LIVREURS, livreur: livreur, zone: zone, carte: carte, suiviLiv: suiviLiv,
    // Lien d'itinéraire Google Maps vers l'adresse du client
    itineraire: function (c) { var a = (c.adr && c.adr.cite ? c.adr.cite + ', ' : c.adresse + ', ') + (c.zone && !/km/.test(c.zone) ? c.zone : ''); return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(c.loc ? c.loc.join(',') : a); },
    service: service, majService: function (o) { ecrire('pb-service', o); signaler('pb-service'); },
    reception: reception, majReception: function (o) { ecrire('pb-recep', o); signaler('pb-recep'); signaler('pb-service'); }, texteBon: texteBon, lienWa: lienWa,
    RESTOS: RESTOS, resto: resto, ouvert: ouvert,
    CATS: CATS, config: config,
    majConfig: function (o) { ecrire('pb-config', o); appliquerConfig(); signaler('pb-config'); signaler('pb-menu'); },
    catalogue: function () { return JSON.parse(JSON.stringify(lire('pb-carte', null) || P)); },
    majCatalogue: function (L) { ecrire('pb-carte', L); signaler('pb-menu'); },
    mode: function () { return lire('pb-mode', 'demo'); },
    // Remise au client : on vide les commandes, les clients et les statistiques ; le menu et les réglages restent
    miseEnService: function () { ecrire('pb-mode', 'prod'); ecrire('pb-cmds', []); ecrire('pb-no', 1); ['pb-z', 'pb-service', 'pb-promo'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); signaler('pb-cmds'); signaler('pb-menu'); signaler('pb-service'); },
    modeDemo: function () { ecrire('pb-mode', 'demo'); ['pb-cmds', 'pb-no'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); amorcer(); signaler('pb-cmds'); },
    sauvegarde: function () { var o = {}; ['pb-config', 'pb-carte', 'pb-dispo', 'pb-prix', 'pb-recep', 'pb-charges', 'pb-promo'].forEach(function (k) { var v = lire(k, null); if (v !== null) o[k] = v; }); return JSON.stringify({ app: 'dzign-pizzaben', v: 1, date: new Date().toISOString(), data: o }); },
    restaurer: function (txt) { var j = JSON.parse(txt); if (!j || j.app !== 'dzign-pizzaben') throw new Error('format'); for (var k in j.data) ecrire(k, j.data[k]); appliquerConfig(); ['pb-config', 'pb-menu', 'pb-recep'].forEach(signaler); },
    menu: menu, lire: lire, ecrire: ecrire, amorcer: amorcer,
    commandes: function () { return lire('pb-cmds', []); },
    enregistrer: function (cmds) { ecrire('pb-cmds', cmds); signaler('pb-cmds'); },
    nouvelleCommande: function (c) { var n = lire('pb-no', 1); c.no = n; if (reception().acceptation === 'auto' && c.st === 'nouv') { c.st = 'prep'; c.four = Date.now(); c.auto = true; } ecrire('pb-no', n + 1); var L = lire('pb-cmds', []); L.push(c); ecrire('pb-cmds', L); signaler('pb-cmds'); return c; },
    promo: function () { return lire('pb-promo', { actif: false, texte: '', plat: 'm0', remise: 15, banniere: false }); },
    majPromo: function (o) { ecrire('pb-promo', o); signaler('pb-menu'); },
    majMenu: function (dispo, prix) { ecrire('pb-dispo', dispo); ecrire('pb-prix', prix); signaler('pb-menu'); },
    surChangement: surChangement,
    reinitialiser: function () { ['pb-cmds', 'pb-no', 'pb-dispo', 'pb-prix', 'pb-recep', 'pb-service', 'pb-z', 'pb-charges', 'pb-promo', 'pb-config', 'pb-carte', 'pb-mode'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); appliquerConfig(); amorcer(); signaler('pb-config'); signaler('pb-cmds'); signaler('pb-menu'); signaler('pb-recep'); signaler('pb-service'); },
    fmt: function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' DA'; },
    numero: function (n) { return '#' + String(n).padStart(3, '0'); }
  };
  amorcer();
})();
