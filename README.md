# TORN Dividend Planner

A Tampermonkey userscript for [TORN](https://www.torn.com/) that makes planning stock dividends faster and easier.

Instead of manually checking which dividend stocks you can afford and calculating combinations yourself, TORN Dividend Planner turns the value of your current stock portfolio into an interactive dividend budget builder.

## Features

- Sorts TORN stocks by the cost required to unlock their dividend.
- Calculates the current value of your existing stock holdings.
- Shows the dividend benefit and required share count for each stock.
- Highlights stocks based on the remaining budget:
    - **Green** — the dividend is currently affordable.
    - **Red** — the dividend is outside the available budget.
- Click an affordable stock to add it to your dividend combination.
- Selected stocks are removed from the available stock list.
- Shows selected dividends in the combination panel.
- Click a selected dividend to remove it from the combination.
- Recalculates the remaining budget after each selection or removal.
- Displays the total cost of the selected combination.
- Can be collapsed to keep the stocks page compact.
- Refreshes its information when the TORN stock market updates.

## How It Works

The planner uses the current total value of your existing stock holdings as a hypothetical budget.

For example:

```text
Current portfolio value
$500,000,000

Selected dividends
$58,699,500

Remaining budget
$441,300,500
```

After selecting a dividend, the planner recalculates which other dividends fit within the remaining budget.

Your actual TORN stock holdings are **not changed** by the userscript. The combination is only a planning tool. The script reads stock information from the TORN page; it does not buy or sell stocks.

## Usage

### 1. Open the TORN stock market

Go to **TORN → Stocks**.

The Dividend Planner appears above the normal stock list once TORN has loaded the stock market.

### 2. Check your budget

The planner displays the current value of your stock portfolio. This is calculated from the stocks you currently own.

### 3. Choose dividends

The available dividends appear in the left panel, sorted by their required investment.

Click an affordable stock to add it to your combination.

### 4. Build your combination

Selected dividends appear in the **Your combination** panel. The planner updates the remaining budget and the affordability of the other dividends.

### 5. Remove a dividend

Click a selected dividend in the right-hand panel to remove it. It returns to the available stocks list and the budget is recalculated.

---

# Development

This section describes the source structure and the responsibility of each class, utility and supporting directory.

## Requirements

- Node.js
- npm
- A browser with Tampermonkey installed to test the userscript in TORN

## Setup

Clone the repository and install its dependencies:

```bash
npm install
```

Build the userscript:

```bash
npm run build
```

Vite bundles the application into:

```text
script.user.js
```

Load or update that generated file in Tampermonkey to test your changes.

## Project Structure

```text
src/
├── class/
│   ├── DividendManager.ts
│   ├── DividendPlanner.ts
│   ├── Portfolio.ts
│   └── Stock.ts
├── data/
│   └── stocks.json
├── style/
│   └── styles.css
├── template/
│   ├── combination-summary.html
│   ├── empty-state.html
│   ├── manager.html
│   ├── selected-stock.html
│   └── stock.html
├── util/
│   ├── dom.ts
│   └── formatter.ts
├── main.ts
└── vite-env.d.ts
```

### Entry point

#### `src/main.ts`

The userscript entry point.

- Checks whether the current TORN page is the stock market page (`sid=stocks`).
- Creates a `DividendPlanner` instance and calls `initialize()`.
- Contains no portfolio, rendering or stock-observation logic.

### Classes

#### `src/class/DividendPlanner.ts`

Coordinates the application.

- Creates and connects the `Portfolio` and `DividendManager` instances.
- Waits for TORN's stock market to become available.
- Initializes the manager and performs the initial portfolio update.
- Handles stock selection and removal.
- Uses a `MutationObserver` to detect changes inside TORN's stock market and refresh the planner.

This class is the application coordinator. It connects the data model to the UI without owning the detailed rendering or portfolio calculations.

#### `src/class/DividendManager.ts`

Owns the planner's user interface.

- Loads and clones the HTML templates.
- Mounts the planner into the TORN stock market page.
- Caches references to UI elements.
- Handles the collapse/expand interaction.
- Renders available stocks, selected stocks, portfolio values and the combination summary.
- Calls the supplied callbacks when a user selects or removes a stock.

It receives a `Portfolio` instance and does not independently manage portfolio state.

#### `src/class/Portfolio.ts`

Owns the selected-stock state and portfolio calculations.

- Stores the current stock data.
- Tracks selected stocks by acronym using a `Set`.
- Calculates total portfolio value, selected dividend cost and remaining budget.
- Sorts stocks by dividend cost.
- Checks whether a stock is affordable.
- Adds and removes selected stocks.

It has no DOM or UI responsibilities.

#### `src/class/Stock.ts`

Reads and represents stock information from the TORN page.

- Finds stock elements using TORN's page markup.
- Extracts each stock's name, acronym, price and owned share count.
- Matches the stock acronym to the dividend information in `data/stocks.json`.
- Exposes calculated values such as owned value and dividend cost.
- Parses formatted numeric values from the page.

It is responsible for translating TORN's DOM data into stock objects used by the rest of the application.

### Data

#### `src/data/stocks.json`

Contains the static dividend reference data.

- `DIVIDEND_DATA` maps stock acronyms to their dividend benefit, required shares, payout cycle and increment share information.
- `STOCK_ACRONYMS` maps company names to their stock acronyms when an acronym cannot be read directly from the page.

Update this file when dividend reference information or company-name mappings change.

### HTML templates

The templates contain the markup used by `DividendManager`. Dynamic values are populated by JavaScript after a template has been cloned.

- `manager.html` — the complete planner layout.
- `stock.html` — an available stock entry.
- `selected-stock.html` — a stock entry in the selected combination.
- `combination-summary.html` — the selected combination's total cost and remaining budget.
- `empty-state.html` — the message shown when no stocks have been selected.

Keep the existing CSS class names in these templates in sync with `style/styles.css` and the selectors used by `DividendManager.ts`.

### Utilities

#### `src/util/dom.ts`

Contains the shared DOM utility for injecting the planner's stylesheet.

- `addStyles(id, styles)` adds a style element to the document head.
- It checks whether an element with the supplied ID already exists to avoid injecting the same stylesheet more than once.

#### `src/util/formatter.ts`

Contains formatting helpers used by the UI.

- `formatCurrency(value)` formats a value as a rounded, localized dollar amount.
- `formatShares(value)` formats a share count.
- `formatPayoutCycle(days)` formats the dividend payout interval.

These helpers keep display formatting consistent and separate from rendering logic.

### Styling

#### `src/style/styles.css`

Contains the planner's styles. The stylesheet is imported as raw text and injected into the page by `addStyles()`.

### Vite configuration

#### `vite.config.mjs`

Configures the userscript build.

- Uses `src/main.ts` as the build entry point.
- Bundles the application as an IIFE.
- Writes the generated userscript to `script.user.js`.
- Adds the Tampermonkey userscript metadata header during the build.

#### `src/vite-env.d.ts`

Loads Vite's client type declarations so the editor understands Vite-specific imports such as `?raw`.

## Development Guidelines

A few conventions help keep the project maintainable:

- Keep `main.ts` limited to entry-point responsibilities.
- Put application coordination and lifecycle logic in `DividendPlanner`.
- Keep DOM creation, event handling and rendering in `DividendManager`.
- Keep portfolio state and calculations in `Portfolio`.
- Keep TORN DOM parsing in `Stock`.
- Keep static dividend reference information in `data/stocks.json`.
- Put markup in the HTML templates rather than building large HTML strings in JavaScript.
- Use `textContent` when inserting dynamic stock values into the UI.
- Keep shared formatting and DOM helpers small and focused.

## Important Notes

### TORN page changes

TORN's website can change its DOM structure, selectors and attributes. The userscript currently relies on selectors and markup from the stock market page.

If TORN changes that structure, stock extraction, manager placement or mutation detection may need to be updated.

### Dividend reference data

Dividend share requirements and payout information are maintained in `src/data/stocks.json`. If TORN changes a dividend's requirements, update the corresponding entry.

### No purchases are made

The userscript only reads information from the TORN page and provides a visual planning interface. It does not automatically buy or sell stocks.

## License

This project is provided as-is for personal use.

TORN and its associated trademarks belong to their respective owners.
