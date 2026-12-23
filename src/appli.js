/* Installer Pearl Vibes sur le téléphone, comme une application.
   Android et ordinateur : le navigateur montre sa propre fenêtre d'installation.
   iPhone, ou page ouverte dans Instagram, Facebook, TikTok : on explique les gestes.
   Dans l'application : les photos se gardent sur le téléphone (hors.js), pour regarder les bijoux sans forfait.
   Le bouton « Installer » est en haut de l'écran, sur l'accueil, en bas du site et sur la page /installer. */
import { HASH } from "./liens.js";
import { SHOP } from "./config.js";
import { photos } from "./hors.js";
const ua = navigator.userAgent, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const APP = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), ANDROID = /Android/.test(ua);
const DANS_APPLI = /FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Snapchat|; wv\)/i.test(ua);
const PREMIERE = `Ouvrez ensuite l'application une fois avec internet : les photos se téléchargent une seule fois, environ ${SHOP.photosMo} Mo. Après, vous regardez tous les bijoux sans forfait.`;
const PAUSE = 3 * 864e5; /* la carte ne revient pas avant 3 jours */

export function appli({ store, openLayer, toast, copy }) {
  let ask = null, shown = false, t1, t2; const card = $("#inst"), carte = $("#hors"), off = HASH || APP; let ferme = false, t3, pageCourante = "";
  const steps = l => `<ol class="in-l">${l.map(x => `<li><span>${x}</span></li>`).join("")}</ol>`;
  /* ce qu'on montre selon le téléphone */
  function guide() {
    const part = `<svg class="in-ic" aria-label="Partager"><use href="#i-share"/></svg>`;
    if (APP) return { cours: `<p class="in-ok"><b>Photos en téléchargement : ${ph.s.n} sur ${ph.s.total}.</b><br>Gardez l'application ouverte.</p>`, fini: `<p class="in-ok"><b>Tout est prêt.</b><br>Les photos sont sur ce téléphone : vous pouvez regarder tous les bijoux sans forfait. Il faut internet pour commander et pour voir les nouveautés.</p>`, plein: `<p class="in-ok"><b>Il n'y a plus assez de place sur ce téléphone.</b><br>Libérez un peu d'espace, puis touchez le bouton.</p><button class="btn in-go" data-hors>Reprendre</button>` }[ph.s.etat] || `<p class="in-ok">Gardez toutes les photos sur ce téléphone, et regardez les bijoux sans forfait.</p><button class="btn in-go" data-hors>Télécharger les photos (${SHOP.photosMo} Mo)</button>`;
    if (ask) return `<button class="btn in-go" data-install>Installer maintenant</button><p class="in-ok">Une petite fenêtre s'ouvre : touchez <b>Installer</b>. C'est tout.</p>`;
    if (DANS_APPLI) return (ANDROID ? `<a class="btn in-go" href="intent://${SHOP.site.replace("https://", "")}/installer#Intent;scheme=https;package=com.android.chrome;end">Ouvrir dans Chrome</a><p class="in-ok">Rien ne se passe ? Faites comme ceci :</p>` : "")
      + steps(["Touchez le menu <b>⋮</b> ou <b>…</b> en haut de l'écran.", `Choisissez <b>Ouvrir dans ${IOS ? "Safari" : "Chrome"}</b> ou <b>Ouvrir dans le navigateur</b>.`, "En haut du site, touchez <b>Installer</b>."]) + `<button class="btn line" data-copy-url>Copier l'adresse du site</button>`;
    if (IOS) return steps([`Touchez le bouton Partager ${part} de votre navigateur. Si vous ne le voyez pas, ouvrez d'abord le menu <b>…</b>`, "Descendez dans la liste et choisissez <b>Sur l'écran d'accueil</b>.", "Touchez <b>Ajouter</b>."]);
    if (ANDROID) return steps(["Ouvrez le menu <b>⋮</b> de votre navigateur.", "Choisissez <b>Installer l'application</b> ou <b>Ajouter à l'écran d'accueil</b>.", "Confirmez."]);
    return `<p class="in-ok">Ouvrez cette page sur votre téléphone pour l'installer.</p><button class="btn line" data-copy-url>Copier le lien</button>`;
  }
  const ready = () => {
    const on = !off && !!(ask || IOS || ANDROID); $$("[data-si-appli]").forEach(e => e.hidden = !on); document.body.classList.toggle("a-installer", on);
    $$("[data-hors-appli]").forEach(e => e.hidden = APP); const p = $("#instPage"); if (p && !HASH) p.innerHTML = guide(); if ($("#install").classList.contains("on")) draw();
  };
  const hide = () => { clearTimeout(t1); clearTimeout(t2); card.classList.remove("on"); card.inert = true };
  function draw() { $("#installB").innerHTML = `<div class="in-top"><img src="/icones/appli-192.png" width="96" height="96" alt=""><p>Pearl Vibes s'ouvre en un geste, en plein écran. C'est gratuit.</p></div>${guide()}${APP ? "" : `<p class="in-n">${PREMIERE}</p>`}` }
  async function install() { hide(); if (!ask) return openLayer("install"); const a = ask; ask = null; a.prompt(); const r = await a.userChoice.catch(() => 0); if (!r || r.outcome !== "accepted") store.set("inst", Date.now()); ready() }
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); ask = e; ready() });
  addEventListener("appinstalled", () => { ask = null; hide(); $$("[data-si-appli]").forEach(e => e.hidden = true); document.body.classList.remove("a-installer"); store.set("inst", Date.now() + 3e12); toast("C'est installé. Ouvrez l'application une fois avec internet.") });
  document.addEventListener("click", e => { if (e.target.closest("[data-install]")) install(); if (e.target.closest("[data-inst-x]")) hide(); if (e.target.closest("[data-copy-url]")) copy(SHOP.site + "/installer", "Lien copié") });
  /* dans l'application : les photos se téléchargent toutes seules, sauf si le téléphone économise les données */
  const ph = photos(s => {
    if (!APP) return; if (s.etat === "fini") store.set("hors", s.total); const p = $("#instPage"); if (p) p.innerHTML = guide(); if (!s.grand) return;
    $("#horsT").textContent = { cours: "Les photos arrivent", fini: "C'est prêt", pause: "En pause", plein: "Plus de place" }[s.etat];
    $("#horsN").textContent = { cours: `${s.n} sur ${s.total}. Gardez l'application ouverte.`, fini: "Regardez tous les bijoux sans forfait.", pause: "Le téléchargement reprend avec internet.", plein: "Libérez un peu d'espace sur le téléphone." }[s.etat];
    $("#horsB").style.transform = `scaleX(${s.n / (s.total || 1)})`; voir(); clearTimeout(t3); if (s.etat === "fini") t3 = setTimeout(() => { ferme = true; voir() }, 7000);
  });
  const voir = () => { const on = ph.s.grand && ph.s.etat !== "attente" && !ferme && !["bijou", "atelier", "installer"].includes(pageCourante); carte.classList.toggle("on", on); carte.inert = !on };
  document.addEventListener("click", e => { if (e.target.closest("[data-hors-x]")) { ferme = true; voir() } if (e.target.closest("[data-hors]")) ph.sync() });
  if (APP && !HASH) { $$("[data-dans-appli]").forEach(e => e.hidden = false); ph.deja(store.get("hors", 0)).catch(() => {}); if (!(navigator.connection && navigator.connection.saveData)) setTimeout(ph.sync, 2500); else if (window.caches) caches.has("pearl-photos").then(h => h && ph.sync()) }
  hide();
  return {
    draw, sansReseau: () => ph.s.etat === "fini",
    /* à chaque page vue. La carte vient une fois par visite, dès la première page, jamais sur une fiche ni dans l'Atelier */
    page(name) { pageCourante = name; voir(); ready(); hide(); if (off || shown || ["bijou", "atelier", "installer"].includes(name) || Date.now() - store.get("inst", 0) < PAUSE) return; t1 = setTimeout(() => { if (!(ask || (IOS && !DANS_APPLI)) || document.body.classList.contains("lock")) return; shown = true; store.set("inst", Date.now()); card.inert = false; card.classList.add("on"); t2 = setTimeout(hide, 20000) }, 4000) }
  };
}
