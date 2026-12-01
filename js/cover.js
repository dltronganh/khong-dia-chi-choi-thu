// The cover on the opening screen: the game's name on a kraft parcel label, with a round red postmark drawn by hand
// in SVG (no images). Shown on the opening's first screen only, in every version of the opening.
import { LANG, t } from "./i18n.js";
import { h, svg } from "./dom.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/**
 * Round postmark: the parcel's number along the top arc, "no recipient" along the bottom arc, the number in the
 * middle. A light displacement filter roughens the edges like a rubber stamp (only once on a page, so the ids hold).
 */
export function postmarkMarkup(top, bottom, mid) {
  return `<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <filter id="kdc-ink" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/>
    </filter>
    <path id="kdc-arc-top" d="M 24 70 A 46 46 0 0 1 116 70"/>
    <path id="kdc-arc-bottom" d="M 16 70 A 54 54 0 0 0 124 70"/>
  </defs>
  <g class="pm-ink" filter="url(#kdc-ink)">
    <circle cx="70" cy="70" r="64" fill="none" stroke-width="4"/>
    <circle cx="70" cy="70" r="38" fill="none" stroke-width="2"/>
    <text class="pm-arc"><textPath href="#kdc-arc-top" startOffset="50%" text-anchor="middle">${esc(top)}</textPath></text>
    <text class="pm-arc"><textPath href="#kdc-arc-bottom" startOffset="50%" text-anchor="middle">${esc(bottom)}</textPath></text>
    <circle cx="13" cy="70" r="2.6"/><circle cx="127" cy="70" r="2.6"/>
    <text class="pm-mid" x="70" y="82" text-anchor="middle">${esc(mid)}</text>
  </g>
</svg>`;
}

/** The cover block. `parcel` is the episode's own name for the parcel ("Bưu kiện số 47"). */
export function cover(parcel) {
  const top = parcel.toLocaleUpperCase(LANG);
  const bottom = t("stampNoOne").toLocaleUpperCase(LANG);
  const mid = (parcel.match(/\d+/) || [""])[0];
  return h("header.cover",
    h("div.cover-name",
      h("h2.cover-title", t("gameName")),
      t("gameNameSub") ? h("p.cover-sub", t("gameNameSub")) : null),
    h("div.cover-stamp", { role: "img", "aria-label": `${parcel} · ${t("stampNoOne")}` },
      svg(postmarkMarkup(top, bottom, mid), "postmark")));
}
