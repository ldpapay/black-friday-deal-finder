// Rendering for Friday Finder: turns deal objects into cards and the
// header stats. No filtering lives here — see filters.js.

import { CHECKED_LABEL } from "./deals.js";
import { discountPct, formatPrice, maxDiscount, saveAmount, totalSaving } from "./filters.js";

const VERDICT_LABEL = {
  "new-low": "NEW LOW",
  strong: "STRONG PRICE",
  routine: "ROUTINE SALE",
};

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="store">' + escapeHtml(deal.store) + '</span>' +
    '<span class="category">' + escapeHtml(deal.category) + '</span></div>' +
    '<h3 class="card-title">' + escapeHtml(deal.title) + '</h3>' +
    '<p class="verdict verdict-' + deal.verdict + '">' + VERDICT_LABEL[deal.verdict] + '</p>' +
    '<p class="verdict-note">' + escapeHtml(deal.verdictNote) + '</p>' +
    '<p class="prices"><span class="sale">' + formatPrice(deal.price) + '</span> ' +
    '<span class="was">' + formatPrice(deal.was) + '</span> ' +
    '<span class="off">-' + pct + '%</span></p>' +
    '<p class="save">You save ' + formatPrice(saveAmount(deal)) + '</p>' +
    '<p class="checked">Checked ' + CHECKED_LABEL + '<br>Source: ' + escapeHtml(deal.source) + '</p>' +
    '<a class="store-link" href="' + deal.url + '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) + ' &rarr;</a>' +
    "</article>"
  );
}

export function renderDeals(container, deals) {
  if (!deals.length) {
    container.innerHTML =
      '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
    return;
  }
  container.innerHTML = deals.map(dealCard).join("");
}

export function renderStats(container, deals, allDeals) {
  const best = deals.length ? Math.max(...deals.map(discountPct)) : 0;
  container.innerHTML =
    '<span><strong>' + deals.length + '</strong> of ' + allDeals.length + ' deals</span>' +
    '<span>Best discount in view: <strong>-' + best + '%</strong></span>' +
    '<span>Checked ' + CHECKED_LABEL + '</span>';
}

export function renderBigNumbers(container, deals) {
  const total = totalSaving(deals);
  const best = maxDiscount(deals);
  const newLows = deals.filter((deal) => deal.verdict === "new-low").length;
  const stores = new Set(deals.map((deal) => deal.store)).size;
  const biggestSave = Math.max(...deals.map(saveAmount));
  container.innerHTML =
    '<div class="big"><span class="big-num">' + deals.length + '</span><span class="big-label">checked deals</span></div>' +
    '<div class="big"><span class="big-num">$' + Math.round(total).toLocaleString("en-US") + '</span><span class="big-label">total savings</span></div>' +
    '<div class="big"><span class="big-num">-' + best + '%</span><span class="big-label">biggest discount</span></div>' +
    '<div class="big"><span class="big-num">' + newLows + '</span><span class="big-label">new all-time lows</span></div>' +
    '<div class="big"><span class="big-num">$' + Math.round(biggestSave).toLocaleString("en-US") + '</span><span class="big-label">biggest single saving</span></div>' +
    '<div class="big"><span class="big-num">' + stores + '</span><span class="big-label">stores</span></div>';
}

export function spotlightCard(deal) {
  const pct = discountPct(deal);
  return (
    '<section class="spotlight"><p class="spotlight-kicker">Best deal today</p>' +
    '<h2>' + escapeHtml(deal.title) + '</h2>' +
    '<p class="spotlight-line"><span class="sale big">' + formatPrice(deal.price) + '</span> ' +
    '<span class="was">' + formatPrice(deal.was) + '</span> ' +
    '<span class="off">-' + pct + '% at ' + escapeHtml(deal.store) + '</span></p>' +
    '<p>' + escapeHtml(deal.verdictNote) + '</p>' +
    '<a class="store-link" href="' + deal.url + '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) + ' &rarr;</a></section>'
  );
}
