// Filtering and sorting for Friday Finder. Pure functions: no DOM here,
// so the deal logic can be read and tested on its own.

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saveAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function formatPrice(value) {
  return "$" + value.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

// One filter state: { query, category, store, minDiscount, sort }.
// query matches title, store or category, case-insensitive.
export function filterDeals(deals, state) {
  const query = (state.query || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (query) {
      const haystack = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (state.category && state.category !== "All" && deal.category !== state.category) return false;
    if (state.store && state.store !== "All" && deal.store !== state.store) return false;
    if (state.minDiscount && discountPct(deal) < state.minDiscount) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") {
    list.sort((a, b) => discountPct(b) - discountPct(a) || saveAmount(b) - saveAmount(a));
  } else if (sort === "saving") {
    list.sort((a, b) => saveAmount(b) - saveAmount(a));
  } else if (sort === "price-low") {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    list.sort((a, b) => b.price - a.price);
  }
  return list;
}

export function bestDeal(deals) {
  return sortDeals(deals, "discount")[0];
}

export function maxDiscount(deals) {
  return Math.max(...deals.map(discountPct));
}

export function totalSaving(deals) {
  return deals.reduce((sum, deal) => sum + saveAmount(deal), 0);
}
