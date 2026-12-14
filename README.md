# HomeHunt — Atlanta Property Search & Mortgage Estimator

Search Atlanta homes by price, bedrooms, neighbourhood and more. Save the
homes you love, compare up to 3 side by side, and see what each one would
actually cost you per month — free, no sign-up, no data leaves your browser.

**Live demo:** https://salehin-shahed.github.io/homehunt-atlanta/

## What it does

- **Live search & filters** — text search across titles, streets,
  neighbourhoods and features, plus price range, minimum beds/baths,
  property type, neighbourhood and listing status. Results update instantly.
- **Result stats** — live count, average price, median price and price range
  for whatever the filters show.
- **7 sort orders** — featured, price low→high / high→low, newest listed,
  most bedrooms, largest first, and best value ($/sqft).
- **Property cards** — price with struck-through old price on drops,
  $/sqft, beds/baths/sqft/year-built, days on market, HOA, and New / Open
  House / Price Drop badges. Artwork is hand-drawn inline SVG per property
  type (house, condo tower, townhouse row) — no external images, so it
  always loads, even offline.
- **Detail view** — full description, feature list, specs and a built-in
  monthly payment estimator (down payment, rate and term adjustable).
- **Save favourites** — heart any home; saved homes persist in the browser
  (localStorage) and can be filtered with “Saved homes only”.
- **Compare up to 3** — a floating compare bar and a side-by-side table:
  price, $/sqft (lowest starred), beds/baths, area, lot, year, parking,
  HOA, days on market and estimated monthly cost.
- **Standalone mortgage calculator** — price, down payment, rate, term and
  HOA, with a full breakdown: principal & interest, property tax
  (~1.1%/yr Atlanta-area rate), insurance and HOA.
- **Responsive** — filters collapse behind a toggle on mobile; cards,
  calculator and tables reflow cleanly.

## Who it is for

Home buyers in Atlanta who want to compare homes honestly — and buyer
agents who want a clean search tool to share with clients. It is also a
FlowCraft Agency portfolio demo: the same search + calculator pattern can
be rebranded for any real-estate client as a lead magnet on their own site.

> **Demo data:** all 24 listings are fictional samples (invented street
> addresses in real Atlanta-area neighbourhoods) for demonstration only.
> They are not real properties. Estimates are rough and not financial
> advice.

## Tech

Pure HTML, CSS and JavaScript — no framework, no build step, no
dependencies, no network calls. Open `index.html` in any browser and it
works, including offline.

## How to run it

```bash
# Option 1 — just open it
open index.html

# Option 2 — serve it locally (any static server works)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```text
homehunt-atlanta/
├── index.html      # App markup: hero + search, filters, results, calculator
├── css/style.css   # All styles, incl. mobile layout + modals
├── js/data.js      # 24 sample listings (fictional demo data)
├── js/app.js       # Search/filter/sort, favourites, compare, mortgage math
└── README.md
```

## Mortgage math

Monthly principal & interest uses the standard amortisation formula
`M = P·r(1+r)^n / ((1+r)^n − 1)`, with tax at ~1.1% of price per year and
a rough insurance estimate on top. Change the down payment, rate or term
in any estimator and the total updates instantly.
