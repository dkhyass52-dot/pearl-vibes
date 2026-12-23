/* Toutes les pages du site, écrites en HTML. Ce fichier sert deux fois :
   dans le navigateur, et au moment du build pour créer une vraie page par bijou. */
import { SHOP, PRIX } from "./config.js";
import { P, CATS, SUBS } from "./data/products.js";
import { LOOK } from "./data/look.js";
import { BEADS, KIND } from "./data/atelier.js";
import { bead, near } from "./perles.js";
import { L } from "./liens.js";

export const fmt = n => n.toLocaleString("fr-FR").replace(/\s/g, "\u202f") + "\u00a0F";
/* tous les prix sont des prix de départ */
export const des = n => "dès " + fmt(n), apd = n => "à partir de " + fmt(n);
/* … sauf ceux des bijoux à prix fixe (FIXE dans config.js) : version longue, version courte */
export const prix = p => p.fixe ? fmt(p.price) : apd(p.price), court = (p, q = 1) => p.fixe ? fmt(p.price * q) : des(p.price * q);
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const byId = id => P.find(p => p.id === id);
export const inCat = k => k === "all" ? P : P.filter(p => p.cat === k);
export const waLink = t => "https://wa.me/" + SHOP.whatsapp + "?text=" + encodeURIComponent(t);
export const ALL = { slug: "boutique", label: "Tous les bijoux", single: "Bijou", tone: "aubergine", intro: "Hair cuffs, colliers, bracelets, bayas, chaînes de pied et serre-tête : toute la collection, montée à la main à Abomey-Calavi." };
export const TONES = { collier: "soleil", bracelet: "rose", baya: "mala", pied: "rose", tete: "soleil", cheveux: "aubergine" };
export const catOf = k => k === "all" ? ALL : { ...CATS[k], tone: TONES[k] };
export const slugOf = Object.fromEntries([...Object.entries(CATS).map(([k, c]) => [c.slug, k]), ["boutique", "all"]]);
const minP = l => Math.min(...l.map(p => p.price));
const ic = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const photo = (id, cls = "", sizes = "(max-width:700px) 100vw, 50vw", lazy = true) => `<img class="${cls}" src="/img/photos/${id}.webp" srcset="/img/photos/${id}-s.webp 560w, /img/photos/${id}.webp 1100w" sizes="${sizes}" alt="" ${lazy ? 'loading="lazy"' : ""} decoding="async">`;

/* les photos d'une fiche après le gros plan : [fin du nom de fichier, légende] */
const vues = id => { const k = LOOK[id] || {}; return k.vues ? Object.entries(k.vues) : [["2", k.deux || "Porté"]] };

/* fil de perles aux couleurs d'un bijou */
export const strand = (p, n = 7) => { const s = p.colors.map(near); return `<span class="strand">${Array.from({ length: n }, (_, i) => bead(s[i % s.length])).join("")}</span>` };

/* ---------- une pièce dans la mosaïque ---------- */
export function tile(p, wish = [], big = false) {
  const k = LOOK[p.id] || {}, t = k.tone || TONES[p.cat], z = "(max-width:700px) 50vw, (max-width:1000px) 33vw, 25vw";
  return `<article class="tile w-${t}${big ? " big" : ""}" data-id="${p.id}">
  <a class="t-a" href="${L("/bijou/" + p.id)}" aria-label="${esc(p.name)}, ${prix(p)}">
    <span class="t-ph">${photo(p.id, "", z)}<img class="t-2" data-src="/img/photos/${p.id}-${vues(p.id)[0][0]}-s.webp" alt=""></span>
    <span class="t-tx"><b>${p.name}</b><span class="t-pr">${p.fixe ? "" : "<small>À partir de</small> "}<span>${fmt(p.price)}</span></span></span>
    ${p.stock <= 3 ? `<em class="t-tag">Plus que ${p.stock}</em>` : p.isNew > 2 ? `<em class="t-tag">Nouveau</em>` : ""}
  </a>
  <button class="heart" data-wish="${p.id}" aria-pressed="${wish.includes(p.id)}" aria-label="Garder ${esc(p.name)} dans vos favoris">${ic("heart")}</button>
  <button class="plus" data-add="${p.id}" aria-label="Ajouter ${esc(p.name)} au panier">${ic("plus")}</button>
</article>`;
}

/* la dernière case de la mosaïque : elle remplit la ligne, quel que soit le nombre de bijoux */
export const promo = n => `<a class="promo w-nuit" href="${L("/atelier")}" style="--c4:${4 - n % 4};--c3:${3 - n % 3};--c2:${2 - n % 2}"><span class="strand">${[0, 0, 3, 10, 3, 0, 0].map(s => bead(s)).join("")}</span><b>Vous l'imaginez autrement ?</b><span>Composez-le dans l'Atelier</span></a>`;

/* ---------- accueil ---------- */
/* les huit coups de cœur, dans l'ordre de la mosaïque */
const COEUR = ["chv-cauris-spirales", "serre-bleu", "pied-trefle", "br-couple", "serre-rose", "baya-rose-poudre", "col-noeud-perle", "baya-nuit-trefles"];
/* en vedette juste après le premier écran : [bijou, photo, couleur de la case] */
const VEDETTE = [["chv-trois-metaux", "portrait", "mala"], ["chv-cauris-spirales", "homme", "soleil"], ["chv-volutes", "portrait", "rose"], ["chv-pierres", "portrait", "aubergine"], ["chv-cauris-anneaux", "chignon", "soleil"], ["chv-cauris-anneaux", "vanilles", "mala"]];
const WORLD = [
  { k: "collier", t: "soleil", img: "colliers", alt: "Femme au chignon tressé portant trois colliers de perles nacrées superposés", tx: "Perles nacrées, coquillages, initiales : du plus discret au plus habillé." },
  { k: "bracelet", t: "rose", img: "bracelets", alt: "Femme souriante, bracelets en éclats de pierres et bracelets lilas aux poignets", tx: "Malachite, œil-de-tigre, onyx, lave : aucun n'est identique à l'autre." },
  { k: "baya", t: "mala", img: "bayas", alt: "Femme en satin vert portant cinq rangs de bayas à la taille", tx: "Cristal, trèfles et lettres, à votre tour de taille et à votre prénom." },
  { k: "cheveux", t: "aubergine", img: "cheveux", alt: "Femme aux longues tresses ornées de cauris et de spirales dorées", tx: "Spirales, cauris et pierres pour les tresses et les locks, posés en une minute.", cta: "Voir les hair cuffs" }
];
export function home({ wish = [] } = {}) {
  const feat = COEUR.map(byId).filter(Boolean);
  return `
<section class="hero w-aubergine" id="hero" data-tone="aubergine">
  <div class="h-tx">
    <h1 class="h-title">On est là <br>pour enfiler <br>des perles.</h1>
    <p>Bijoux faits main à <i class="nb">Abomey-Calavi.</i> <span>Commande sur WhatsApp.</span></p>
    <div class="h-go"><a class="btn" href="${L("/boutique")}">Voir les bijoux</a><a class="btn line" href="${L("/atelier")}">Composer<span>&nbsp;le mien</span></a></div>
  </div>
  <div class="h-img"><img src="/img/univers/amies.webp" srcset="/img/univers/amies-m.webp 860w, /img/univers/amies.webp 1546w" sizes="(max-width:800px) 100vw, 56vw" width="1546" height="1395" fetchpriority="high" alt="Trois amies qui rient et portent des bracelets en pierres, des bayas roses et des cauris dans les tresses"></div>
</section>

<section class="vdt" id="hair-cuffs" data-tone="rose">
  <div class="v-tx w-rose"><h2>Les hair cuffs</h2><p>${CATS.cheveux.intro}</p><div class="v-go"><a class="btn" href="${L("/cheveux")}">Voir les hair cuffs</a><b>${des(minP(inCat("cheveux")))}</b></div></div>
  <div class="v-row" tabindex="0" role="group" aria-label="Les hair cuffs portés">${VEDETTE.map(([id, v, t]) => { const p = byId(id); return `<a class="v-it w-${t}" href="${L("/bijou/" + id)}"><span class="v-ph">${photo(id + "-" + v, "", "(max-width:800px) 72vw, 25vw")}</span><span class="v-n"><b>${LOOK[id].vues[v]}</b>${p.name}, ${court(p)}</span></a>`; }).join("")}</div>
</section>

<section class="app-b w-mala" data-tone="mala" data-si-appli hidden>
  <img src="/icones/appli-512.png" width="190" height="190" alt="" loading="lazy">
  <div><h2>Installez l'application Pearl Vibes</h2><p>La boutique s'ouvre en un geste, même avec peu de réseau. C'est gratuit.</p><button class="btn" data-install><svg aria-hidden="true"><use href="#i-dl"/></svg>Installer l'application</button></div>
</section>

<section class="trip" id="collections">
  <div class="pin">${WORLD.map((w, i) => { const l = inCat(w.k), c = CATS[w.k]; return `
    <div class="plan w-${w.t}${c.label.length > 9 ? " long" : ""}" data-i="${i}" data-tone="${w.t}">
      <h2>${c.label}</h2>
      <img class="p-obj" src="/img/univers/${w.img}.webp" alt="${w.alt}" ${i ? 'loading="lazy"' : ""} decoding="async">
      <div class="p-tx"><p>${w.tx}</p><a class="btn" href="${L("/" + c.slug)}">${w.cta || `Voir les ${l.length} ${c.label.toLowerCase()}`}</a><span class="p-from">${des(minP(l))}</span></div>
    </div>`; }).join("")}
    <i class="b seed" aria-hidden="true" style="--s:0"></i>
  </div>
</section>

<section class="quilt-sec" id="coups-de-coeur" data-tone="blanc">
  <div class="q-head"><h2>Nos coups de cœur</h2><a class="btn line" href="${L("/boutique")}">Voir les ${P.length} bijoux</a></div>
  <div class="quilt">${feat.map(p => tile(p, wish)).join("")}</div>
</section>

${atelier()}

<section class="how w-rose" data-tone="rose">
  <div class="how-in">
    <div class="how-tx"><h2>Votre commande s'écrit toute seule</h2>
      <ol class="steps">
        <li>${bead(0)}<div><b>Choisissez vos pièces</b><p>Taille, couleur, prénom ou message : tout se règle sur la page du bijou.</p></div></li>
        <li>${bead(3)}<div><b>Touchez « Commander sur WhatsApp »</b><p>Le message est déjà rempli, avec tout le détail. Vous n'avez qu'à l'envoyer.</p></div></li>
        <li>${bead(10)}<div><b>On confirme le prix et on livre</b><p>Vous recevez le prix exact avant de payer. Paiement à la livraison à Abomey-Calavi et Cotonou, ou par Mobile Money pour les autres villes.</p></div></li>
      </ol></div>
    <figure class="chat"><div class="bub">${esc(`Bonjour Pearl Vibes ✨\nJe souhaite commander :\n\n1. Set Onyx & Or (82 cm, « AYABA ») × 1, ${apd(PRIX.baya)}\n2. Collier Initiale (Ivoire, 40 cm) × 1, ${apd(PRIX.collier)}\n\nMerci de me confirmer le prix exact 🙏`)}<span>14:32</span></div><figcaption>Exemple de message</figcaption></figure>
  </div>
</section>

<section class="story w-blanc" id="histoire" data-tone="blanc">
  <div class="st-img">${photo("histoire", "", "(max-width:800px) 100vw, 50vw")}</div>
  <div class="st-tx"><h2>Montées une à une, <i class="nb">à Abomey-Calavi</i></h2>
    <p>Nous choisissons le cristal, les perles nacrées et les pierres naturelles pour leur éclat et leur solidité. Les bayas sont montées sur coton ciré ou avec un fermoir amovible, les colliers et les bracelets sur fil gainé, avec un nœud discret toutes les dix perles.</p>
    <p>Un prénom à faire écrire, une taille à ajuster, une couleur introuvable ? Écrivez-nous, nous répondons dans la journée.</p>
    <p class="row"><a class="btn wa" data-ask href="${waLink(`Bonjour ${SHOP.name}, j'ai une question sur vos bijoux.`)}" target="_blank" rel="noopener">${ic("wa")}Écrire sur WhatsApp</a><a class="btn line" href="${L("/aide")}">Tailles, livraison, entretien</a></p></div>
</section>`;
}

/* ---------- atelier ---------- */
export function atelier(page = false) {
  return `
<section class="atelier w-nuit" id="atelier" data-tone="nuit">
  <div class="at-in">
    <div class="at-head"><${page ? "h1" : "h2"}>L'Atelier</${page ? "h1" : "h2"}><p>Enfilez vos perles une à une. Nous montons exactement ce que vous voyez<span class="lg">, puis nous vous envoyons une photo avant la livraison</span>.</p></div>
    <div class="stage" id="stage"><canvas id="cv" role="img" aria-label="Votre création. Touchez une perle pour la retirer."></canvas><p class="at-hint" id="atHint">Touchez une perle pour la retirer</p></div>
    <div class="panel">
      <div class="seg" id="kind" role="group" aria-label="Type de pièce">${Object.entries(KIND).map(([k, v], i) => `<button aria-pressed="${!i}" data-k="${k}">${v.label}</button>`).join("")}</div>
      <div class="len"><label for="len"><span id="lenHint">Tour de poignet</span><output id="lenOut" for="len">17 cm</output></label><input type="range" id="len" min="14" max="22" step="0.5" value="17"></div>
      <div class="tray" id="tray" role="group" aria-label="Ajouter une perle">${BEADS.map(b => `<button data-b="${b.id}">${bead(b.s)}<span>${b.name.replace("Perle ", "").replace(/^./, c => c.toUpperCase())}</span></button>`).join("")}</div>
      <form class="at-name" id="atName" autocomplete="off"><label for="aName">Votre prénom en lettres</label><span class="pill"><input id="aName" maxlength="12" placeholder="Ex. Ayélé" autocapitalize="characters" spellcheck="false" enterkeyhint="done"><button type="submit">Enfiler</button></span></form>
      <div class="acts"><button id="mRand">Surprenez-moi</button><button id="mFill">Compléter</button><button id="mUndo">Annuler</button><button id="mClear">Vider</button></div>
      <div class="at-sum"><p><span>À partir de</span><b id="atTotal">${fmt(PRIX.bracelet)}</b><span id="atInfo">Prix exact sur WhatsApp</span></p><button class="btn" id="atAdd">Ajouter au panier</button></div>
    </div>
  </div>
</section>`;
}

/* ---------- catalogue ---------- */
export function shop(k, { wish = [] } = {}) {
  const c = catOf(k), l = inCat(k);
  return `
<section class="cat-head w-${c.tone}${c.label.length > 18 ? " long" : ""}" data-tone="${c.tone}">
  <h1>${c.label}</h1><p>${c.intro}</p>
  <nav class="cat-nav" aria-label="Collections">${["all", ...Object.keys(CATS)].map(x => `<a href="${L("/" + catOf(x).slug)}" ${x === k ? 'aria-current="page"' : ""}>${x === "all" ? "Tout" : CATS[x].label}</a>`).join("")}</nav>
</section>
<section class="shop" data-tone="blanc">
  <div class="tools"><div class="chips scroll" id="subs" role="group" aria-label="Filtrer"></div>
    <label class="sel"><span class="sr">Trier</span><select id="fSort"><option value="feat">Sélection</option><option value="new">Nouveautés</option></select></label></div>
  <div class="quilt" id="grid" aria-live="polite">${sorted(l, "feat").map(p => tile(p, wish)).join("")}${promo(l.length)}</div>
  ${k === "baya" ? `<a class="band w-soleil" href="${L("/aide")}"><b>Quelle longueur choisir ?</b><span>Mesurez votre tour, nous calculons la baya.</span></a>` : ""}
</section>`;
}
export function subsOf(k) {
  const l = inCat(k), s = k === "all" ? [] : SUBS[k].map(([id, lab]) => [id, lab, l.filter(p => p.sub === id).length]);
  return [["all", "Tout", l.length], ...s, ["perso", "Avec un prénom", l.filter(p => p.perso).length], ["rare", "Dernières pièces", l.filter(p => p.stock <= 3).length]].filter(x => x[2] > 0);
}
export function sorted(l, s) {
  l = [...l]; if (s === "new") l.sort((a, b) => b.isNew - a.isNew || a.rank - b.rank); else l.sort((a, b) => ((+b.feat || 0) - (+a.feat || 0)) || a.rank - b.rank); return l;
}

/* ---------- un bijou ---------- */
const cap = s => s[0].toUpperCase() + s.slice(1);
export function product(p, { wish = [] } = {}) {
  const k = LOOK[p.id] || {}, t = k.tone || TONES[p.cat], c = CATS[p.cat], V = vues(p.id);
  const rel = P.filter(x => x.cat === p.cat && x.id !== p.id).sort((a, b) => (b.sub === p.sub) - (a.sub === p.sub) || a.rank - b.rank).slice(0, 4);
  return `
<article class="pdp">
  <div class="pd-gal w-${t}" data-tone="${t}">
    <div class="pd-track" id="track" tabindex="0" aria-label="Photos de ${esc(p.name)}">
      <figure class="sl"><img src="/img/photos/${p.id}.webp" srcset="/img/photos/${p.id}-s.webp 560w, /img/photos/${p.id}.webp 1100w" sizes="(max-width:800px) 100vw, 50vw" alt="${esc(p.name)}, gros plan" fetchpriority="high"></figure>
      ${V.map(([n, l]) => `<figure class="sl"><img src="/img/photos/${p.id}-${n}.webp" srcset="/img/photos/${p.id}-${n}-s.webp 560w, /img/photos/${p.id}-${n}.webp 1100w" sizes="(max-width:800px) 100vw, 50vw" alt="${esc(p.name)}, ${l.toLowerCase()}" loading="lazy"></figure>`).join("")}
    </div>
    <div class="pd-dots${V.length > 1 ? " many" : ""}" id="dots"><button aria-pressed="true" aria-label="Voir le gros plan"><img src="/img/photos/${p.id}-s.webp" alt=""><span>Le bijou</span></button>${V.map(([n, l]) => `<button aria-pressed="false" aria-label="Voir la photo : ${l.toLowerCase()}"><img src="/img/photos/${p.id}-${n}-s.webp" alt="" loading="lazy"><span>${l}</span></button>`).join("")}</div>
  </div>
  <div class="pd-info">
    <a class="back" href="${L("/" + c.slug)}">${c.label}</a>
    <h1>${p.name}</h1>
    <p class="pd-price">${p.fixe ? "" : "<em>À partir de</em>"}<b id="pdPrice">${fmt(p.price)}</b>${p.badges.filter(b => b !== "Nouveau").map(b => `<span>${b}</span>`).join("")}</p>
    <p class="pd-desc">${p.desc}</p>${p.fixe ? "" : `<p class="pd-ex">Le prix exact dépend de votre demande. Nous vous le confirmons sur WhatsApp, avant de commencer.</p>`}<p class="pd-note">Photos de présentation. Chaque pièce est montée à la main : une nuance ou une breloque peut légèrement changer.</p>
    <form id="pdForm" autocomplete="off">
    ${Object.entries(p.opts).filter(([o, v]) => !(p.cat === "baya" && o === "taille")).map(([o, v]) => `<fieldset data-opt="${esc(o)}"><legend>${cap(o)}</legend><div class="opts">${v.map((x, i) => `<label><input type="radio" name="o-${esc(o)}" value="${esc(x)}" ${i ? "" : "checked"}><span>${x}</span></label>`).join("")}</div></fieldset>`).join("")}
    ${p.cat === "baya" ? `<div class="fld"><label for="pdWaist">Votre tour en cm</label><input id="pdWaist" type="number" inputmode="decimal" min="40" max="160" placeholder="Ex. 82"><a class="lnk" href="${L("/aide")}">Comment me mesurer</a></div>` : ""}
    ${p.perso ? `<div class="fld"><label for="pdName">${p.id === "col-initiale" ? "Votre lettre" : "Prénom ou message, si vous en voulez un"}</label><input id="pdName" maxlength="${p.id === "col-initiale" ? 2 : 22}" placeholder="${p.id === "col-initiale" ? "Ex. A" : "Ex. Ayélé"}" autocapitalize="characters" spellcheck="false"><div class="name-str" id="nameStr" aria-hidden="true"></div></div>` : ""}
    <div class="buy"><div class="qty"><button type="button" data-d="-1" aria-label="Une de moins">−</button><output id="pdQty">1</output><button type="button" data-d="1" aria-label="Une de plus">+</button></div>
      <button class="btn" type="submit">Ajouter<span class="lg">&nbsp;au panier</span></button>
      <button class="round" type="button" data-wish="${p.id}" aria-pressed="${wish.includes(p.id)}" aria-label="Garder dans vos favoris">${ic("heart")}</button></div>
    </form>
    <dl class="specs"><div><dt>Matières</dt><dd>${strand(p, 9)}${p.mat}</dd></div>
      <div><dt>Disponibilité</dt><dd>${p.stock <= 3 ? `${p.stock} en stock, puis 3 jours sur commande` : "En stock, expédié sous 24 h"}</dd></div>
      <div><dt>Entretien</dt><dd>Le parfum avant les bijoux, jamais après. Un chiffon doux suffit.</dd></div></dl>
    <p class="row"><a class="btn line" data-ask target="_blank" rel="noopener" href="${waLink(`Bonjour ${SHOP.name}, pourriez-vous m'envoyer une vraie photo de « ${p.name} »${p.fixe ? "" : " et me dire son prix"} ? Merci !`)}">${ic("wa")}Demander une vraie photo</a><button class="btn line" id="share" data-id="${p.id}">${ic("share")}Partager</button></p>
  </div>
</article>
<section class="quilt-sec" data-tone="blanc"><div class="q-head"><h2>À porter avec</h2></div><div class="quilt">${rel.map(x => tile(x, wish)).join("")}</div></section>`;
}

/* ---------- installer l'application : le lien à envoyer aux clientes ---------- */
export const installer = () => `
<section class="ins w-aubergine" data-tone="aubergine">
  <img src="/icones/appli-512.png" width="180" height="180" alt="L'icône de l'application Pearl Vibes">
  <h1>L'application Pearl Vibes</h1>
  <p>La boutique s'ouvre en un geste. C'est gratuit.</p>
</section>
<section class="ins-b" data-tone="blanc"><div id="instPage"><ol class="in-l"><li><span>Ouvrez le menu <b>⋮</b> de votre navigateur.</span></li><li><span>Choisissez <b>Installer l'application</b> ou <b>Sur l'écran d'accueil</b>.</span></li><li><span>Confirmez.</span></li></ol></div>
  <a class="btn line" href="${L("/boutique")}">Voir les bijoux</a></section>`;

/* ---------- aide ---------- */
const FAQ = [
  ["Comment se passe la commande ?", "Ajoutez vos pièces au panier, indiquez votre nom et votre quartier, puis touchez « Commander sur WhatsApp ». Votre panier s'écrit dans un message. Nous confirmons avec vous le prix exact, le délai et le paiement."],
  ["Pourquoi « à partir de » ?", "Le prix dépend du bijou et de ce que vous demandez. Vous recevez le prix exact sur WhatsApp, avant de confirmer votre commande."],
  ["Comment poser un hair cuff ?", "La spirale : passez le bout de la tresse ou de la lock dedans, puis faites-la monter où vous voulez. L'anneau : ouvrez-le, piquez-le dans la tresse, refermez. Pour les enlever, faites l'inverse, la coiffure ne bouge pas."],
  ["Quels moyens de paiement acceptez-vous ?", "Paiement à la livraison en espèces à Abomey-Calavi et Cotonou, ou par MTN Mobile Money et Moov Money pour les autres villes."],
  ["Puis-je faire écrire un prénom ?", "Oui, sur les bijoux qui ont une case « Prénom ou message » et dans l'Atelier. Les lettres disponibles vont de A à Z, sans accent, avec les chiffres."],
  ["Combien de temps pour une pièce sur mesure ?", "Comptez 48 à 72 h pour une création de l'Atelier. Nous vous envoyons une photo de la pièce terminée avant l'expédition."],
  ["Comment entretenir mes perles ?", "Mettez votre parfum avant vos bijoux, jamais après. Essuyez les perles nacrées avec un chiffon doux et rangez chaque pièce à plat dans sa pochette. Les bayas en coton ciré supportent la douche : laissez-les sécher à l'air libre."],
  ["Livrez-vous hors du Bénin ?", "Oui, au Togo, au Nigeria, en Côte d'Ivoire et en Europe, sur devis selon le poids du colis. Choisissez « Hors Bénin » dans le panier."]
];
export function aide() {
  return `
<section class="cat-head w-soleil" data-tone="soleil"><h1>À votre mesure</h1><p>Un mètre ruban, trente secondes, et la pièce tombe juste.</p></section>
<section class="sizes" data-tone="blanc">
  <div class="sz"><h2>La baya</h2><p>Passez le mètre là où vous voulez la porter : à la taille, sur les hanches ou entre les deux.</p>
    <div class="len big"><label for="waist"><span>Votre tour</span><output id="waistOut" for="waist">78 cm</output></label><input type="range" id="waist" min="50" max="140" step="1" value="78"></div>
    <div class="waist-str" id="waistStr" aria-hidden="true"></div><p class="res" id="waistRes"></p></div>
  <div class="sz"><h2>Le bracelet</h2><p>Mesurez juste au-dessus de l'os du poignet.</p>
    <div class="len big"><label for="wrist"><span>Votre poignet</span><output id="wristOut" for="wrist">16 cm</output></label><input type="range" id="wrist" min="14" max="19.5" step="0.5" value="16"></div>
    <div class="sz-row" id="wristRow">${[["S", 16], ["M", 17.5], ["L", 19], ["XL", 20.5]].map(([s, l]) => `<div data-s="${s}"><b>${s}</b><span>${String(l).replace(".", ",")} cm</span></div>`).join("")}</div><p class="res" id="wristRes"></p></div>
</section>
<section class="faq" id="faq" data-tone="blanc"><h2>Livraison, paiement, entretien</h2><div>${FAQ.map(([q, a], i) => `<details ${i ? "" : "open"}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
  <table><caption>Frais de livraison</caption><tbody>${SHOP.zones.map(z => `<tr><td>${z.label}</td><td>${z.fee === null ? "Sur devis" : z.fee === 0 ? "Gratuit" : fmt(z.fee)}</td></tr>`).join("")}</tbody></table></section>`;
}
export const lost = () => `<section class="cat-head w-aubergine" data-tone="aubergine"><h1>Le fil s'est cassé</h1><p>Cette page n'existe plus. Les bijoux, eux, sont toujours là.</p><p class="row"><a class="btn" href="${L("/boutique")}">Voir tous les bijoux</a></p></section>`;

/* ---------- quelle page, quel titre ---------- */
/* espaces insécables : un « ? » ou un « » » ne se retrouve jamais seul au début d'une ligne */
const insec = h => h.replace(/ ([:?!;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
export function page(path, ctx) { const g = route(path, ctx); g.html = insec(g.html); return g }
function route(path, ctx) {
  const m = path.match(/^\/bijou\/([\w-]+)$/), p = m && byId(m[1]); const D = "Hair cuffs, colliers, bracelets, bayas, chaînes de pied et serre-tête montés à la main à Abomey-Calavi. Commande sur WhatsApp, livraison à Cotonou et partout au Bénin.";
  if (p) return { html: product(p, ctx), title: `${p.name}, ${prix(p)} | Pearl Vibes`, desc: p.desc, img: `/partage/${p.id}.jpg?v=4`, name: "bijou", p };
  if (path === "/") return { html: home(ctx), title: "Pearl Vibes | Bijoux en perles à Abomey-Calavi", desc: D, img: "/partage/accueil.jpg?v=5", name: "accueil" };
  const s = slugOf[path.slice(1)]; if (s) return { html: shop(s, ctx), title: s === "all" ? "Tous les bijoux | Pearl Vibes" : s === "cheveux" ? "Hair cuffs et cauris pour tresses et locks | Pearl Vibes" : s === "tete" ? "Serre-tête en cristal et barrettes | Pearl Vibes" : s === "pied" ? "Chaînes de pied en perles et cristal | Pearl Vibes" : `${catOf(s).label} en perles | Pearl Vibes`, desc: catOf(s).intro, img: `/partage/${catOf(s).slug}.jpg?v=6`, name: "shop", k: s };
  if (path === "/atelier") return { html: atelier(true), title: "L'Atelier : composez votre bijou | Pearl Vibes", desc: "Choisissez vos perles une à une, ajoutez votre prénom, et commandez sur WhatsApp.", img: "/partage/accueil.jpg?v=5", name: "atelier" };
  if (path === "/aide") return { html: aide(), title: "Tailles, livraison et entretien | Pearl Vibes", desc: "Trouver sa taille de baya ou de bracelet, frais de livraison, paiement et entretien des perles.", img: "/partage/accueil.jpg?v=5", name: "aide" };
  if (path === "/installer") return { html: installer(), title: "L'application Pearl Vibes", desc: "Installez la boutique sur votre téléphone en un geste. C'est gratuit.", img: "/partage/installer.jpg", name: "installer" };
  return { html: lost(), title: "Page introuvable | Pearl Vibes", desc: D, img: "/partage/accueil.jpg?v=5", name: "404" };
}
