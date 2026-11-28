// Friday Finder wiring: state, controls, and the first render.
// Deals come from deals.js, logic from filters.js, HTML from render.js.

import { CATEGORIES, CHECKED_LABEL, DEALS, STORES } from "./deals.js";
import { bestDeal, filterDeals, sortDeals } from "./filters.js";
import { renderBigNumbers, renderDeals, renderStats, spotlightCard } from "./render.js";

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };

const grid = document.getElementById("grid");
const stats = document.getElementById("stats");
const count = document.getElementById("count");
const searchInput = document.getElementById("search");
const categoryRow = document.getElementById("categories");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const sortSelect = document.getElementById("sort");

function buildCategoryButtons() {
  const all = ["All", ...CATEGORIES];
  categoryRow.innerHTML = all
    .map(
      (name) =>
        '<button type="button" class="pill' + (name === "All" ? " active" : "") + '" data-category="' +
        name + '">' + name + "</button>",
    )
    .join("");
  categoryRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    categoryRow.querySelectorAll(".pill").forEach((pill) => {
      pill.classList.toggle("active", pill === button);
    });
    apply();
  });
}

function buildStoreOptions() {
  storeSelect.innerHTML =
    '<option value="All">All stores</option>' +
    STORES.map((name) => '<option value="' + name + '">' + name + "</option>").join("");
}

function apply() {
  const filtered = sortDeals(filterDeals(DEALS, state), state.sort);
  renderDeals(grid, filtered);
  renderStats(stats, filtered, DEALS);
  count.textContent =
    filtered.length === DEALS.length
      ? "Showing all " + DEALS.length + " deals"
      : "Showing " + filtered.length + " of " + DEALS.length + " deals";
}

function readSharedLink() {
  // A filtered view can be shared as a link, e.g. ?category=Audio&store=Amazon.
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  if (category && (category === "All" || CATEGORIES.includes(category))) {
    state.category = category;
    categoryRow.querySelectorAll(".pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === category);
    });
  }
  const store = params.get("store");
  if (store && (store === "All" || STORES.includes(store))) {
    state.store = store;
    storeSelect.value = store;
  }
  const discount = Number(params.get("discount"));
  if (discount > 0) {
    state.minDiscount = discount;
    discountSelect.value = String(discount);
  }
  const query = params.get("q");
  if (query) {
    state.query = query;
    searchInput.value = query;
  }
  const sort = params.get("sort");
  if (sort && ["discount", "saving", "price-low", "price-high"].includes(sort)) {
    state.sort = sort;
    sortSelect.value = sort;
  }
}

function init() {
  document.getElementById("spotlight").innerHTML = spotlightCard(bestDeal(DEALS));
  renderBigNumbers(document.getElementById("bignumbers"), DEALS);
  document.getElementById("checked-note").textContent =
    "All prices checked " + CHECKED_LABEL + ". Prices can change — confirm at the store before you buy.";
  buildCategoryButtons();
  buildStoreOptions();
  readSharedLink();
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    apply();
  });
  storeSelect.addEventListener("change", () => {
    state.store = storeSelect.value;
    apply();
  });
  discountSelect.addEventListener("change", () => {
    state.minDiscount = Number(discountSelect.value);
    apply();
  });
  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    apply();
  });
  apply();
}

init();
