/* Installer Pearl Vibes sur le téléphone, comme une application.
   Android et ordinateur : le navigateur montre sa propre fenêtre d'installation.
   iPhone, ou page ouverte dans Instagram, Facebook, TikTok : on explique les gestes. */
import { HASH } from "./liens.js";
import { SHOP } from "./config.js";
const ua = navigator.userAgent, $ = s => document.querySelector(s);
const APP = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), ANDROID = /Android/.test(ua);
const DANS_APPLI = /FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Snapchat|; wv\)/i.test(ua);
const PAUSE = 14 * 864e5; /* la carte ne revient pas avant 14 jours */

export function appli({ store, openLayer, toast, copy }) {
  let ask = null, seen = 0, shown = false, t1, t2; const card = $("#inst"), li = $("#instLi"), off = HASH || APP;
  const ready = () => { li.hidden = off || !(ask || IOS || ANDROID) };
  const hide = () => { clearTimeout(t1); clearTimeout(t2); card.classList.remove("on"); card.inert = true };
  async function install() { hide(); if (!ask) return openLayer("install"); const a = ask; ask = null; a.prompt(); const r = await a.userChoice.catch(() => 0); if (!r || r.outcome !== "accepted") store.set("inst", Date.now()); ready() }
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); ask = e; ready() });
  addEventListener("appinstalled", () => { ask = null; hide(); li.hidden = true; store.set("inst", Date.now() + 3e12); toast("Pearl Vibes est sur votre écran d'accueil") });
  document.addEventListener("click", e => { if (e.target.closest("[data-install]")) install(); if (e.target.closest("[data-inst-x]")) hide(); if (e.target.closest("[data-copy-url]")) copy(SHOP.site, "Adresse copiée") });
  ready(); hide();
  return {
    /* à chaque page vue : la carte vient une seule fois, à partir de la 3e page, jamais sur une fiche ni dans l'Atelier */
    page(name) { seen++; hide(); if (off || shown || seen < 3 || name === "bijou" || name === "atelier" || Date.now() - store.get("inst", 0) < PAUSE) return; t1 = setTimeout(() => { if (!(ask || (IOS && !DANS_APPLI)) || document.body.classList.contains("lock")) return; shown = true; store.set("inst", Date.now()); card.inert = false; card.classList.add("on"); t2 = setTimeout(hide, 16000) }, 1800) },
    draw() {
      const part = `<svg class="in-ic" aria-label="Partager"><use href="#i-share"/></svg>`;
      const l = DANS_APPLI ? ["Touchez le menu <b>⋮</b> ou <b>…</b> en haut de l'écran.", `Choisissez <b>Ouvrir dans ${IOS ? "Safari" : "Chrome"}</b> ou <b>Ouvrir dans le navigateur</b>.`, "Tout en bas du site, touchez <b>Installer l'application</b>."]
        : IOS ? [`Touchez le bouton Partager ${part} de votre navigateur. Si vous ne le voyez pas, ouvrez d'abord le menu <b>…</b>`, "Descendez dans la liste et choisissez <b>Sur l'écran d'accueil</b>.", "Touchez <b>Ajouter</b>."]
        : ["Ouvrez le menu <b>⋮</b> de votre navigateur.", "Choisissez <b>Installer l'application</b> ou <b>Ajouter à l'écran d'accueil</b>.", "Confirmez."];
      $("#installB").innerHTML = `<div class="in-top"><img src="/icones/appli-192.png" width="96" height="96" alt=""><p>Pearl Vibes s'ouvre en un geste, en plein écran. C'est gratuit et ça ne prend presque pas de place.</p></div><ol class="in-l">${l.map(x => `<li><span>${x}</span></li>`).join("")}</ol>${DANS_APPLI ? `<button class="btn line" data-copy-url>Copier l'adresse du site</button>` : ""}`;
    }
  };
}
