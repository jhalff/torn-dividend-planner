import { createElement, addTextElement, addStyles } from '../util/dom.js';
import { formatCurrency, formatShares, formatPayoutCycle } from '../util/formatter.js';

import styles from '../styles/styles.css?raw';

export default class DividendManager {
  constructor({ portfolio, onSelectStock, onRemoveStock }) {
    this.portfolio = portfolio;
    this.onSelectStock = onSelectStock;
    this.onRemoveStock = onRemoveStock;
    this.element = null;
    this.ui = null;
  }

  mount() {
    if (this.element) {
      return true;
    }

    const managerElement = createElement('div');

    managerElement.id = 'torn-dividend-manager';
    managerElement.classList.add('is-collapsed');

    managerElement.innerHTML = `
      <div class="tsm-header">
        <div class="tsm-header-title">
          <strong>Dividend Planner</strong>
          <span class="tsm-header-count"></span>
        </div>
        <button type="button" class="tsm-toggle" aria-label="Expand stock manager" aria-expanded="false">
          ▼
        </button>
      </div>

      <div class="tsm-content">
        <div class="tsm-portfolio">
          <div class="tsm-portfolio-value">
            Total: <strong>$0</strong>
          </div>
          <div class="tsm-portfolio-remaining">
            Available: <strong>$0</strong>
          </div>
        </div>

        <div class="tsm-layout">
          <div class="tsm-stocks-panel">
            <div class="tsm-section-title">
              Dividend stocks
            </div>
            <div class="tsm-list"></div>
          </div>

          <div class="tsm-right-panel">
            <div class="tsm-combinations">
              <div class="tsm-section-title">
                Your combination
              </div>
              <div class="tsm-combination-list"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const stockMarket = document.querySelector(
      '[class*="stockMarket___"], [data-testid*="stock-market" i]'
    ) || document.querySelector('[data-name="nameTab"]')?.parentElement;

    if (!stockMarket?.parentElement) {
      return false;
    }

    stockMarket.parentElement.insertBefore(managerElement, stockMarket);
    this.element = managerElement;

    this.cacheUIElements();
    addStyles('torn-dividend-manager-styles', styles);
    this.bindEvents();

    return true;
  }

  cacheUIElements() {
    this.ui = {
      stockCount: this.element.querySelector('.tsm-header-count'),
      toggle: this.element.querySelector('.tsm-toggle'),
      portfolio: this.element.querySelector('.tsm-portfolio'),
      portfolioValue: this.element.querySelector('.tsm-portfolio-value strong'),
      portfolioRemaining: this.element.querySelector('.tsm-portfolio-remaining strong'),
      stockList: this.element.querySelector('.tsm-list'),
      combinationList: this.element.querySelector('.tsm-combination-list'),
    };
  }

  bindEvents() {
    this.ui.toggle.addEventListener('click', () => {
      const isCollapsed = this.element.classList.toggle('is-collapsed');

      this.ui.toggle.textContent = isCollapsed ? '▼' : '▲';
      this.ui.toggle.setAttribute('aria-expanded', String(!isCollapsed));
      this.ui.toggle.setAttribute('aria-label',isCollapsed ? 'Expand stock manager' : 'Collapse stock manager');
    });
  }

  createStockElement(stock) {
    const affordable = this.portfolio.canAfford(stock);

    const item = createElement(
      'button',
      `tsm-stock ${
        affordable ? 'tsm-affordable' : 'tsm-unaffordable'
      }`
    );

    item.type = 'button';
    item.disabled = !affordable;
    item.title = affordable
      ? 'Click to add to combination'
      : 'Not enough funds';

    addTextElement(
      item,
      'span',
      'tsm-acronym',
      stock.acronym
    );

    const nameContainer = createElement('span', 'tsm-name');

    addTextElement(
      nameContainer,
      'span',
      'tsm-company',
      stock.name
    );

    addTextElement(
      nameContainer,
      'span',
      'tsm-benefit',
      stock.benefit
    );

    addTextElement(
      nameContainer,
      'span',
      'tsm-cycle',
      formatPayoutCycle(stock.payoutCycle)
    );

    item.appendChild(nameContainer);

    const details = createElement('span', 'tsm-details');

    addTextElement(
      details,
      'span',
      'tsm-shares',
      formatShares(stock.benefitShares)
    );

    addTextElement(
      details,
      'span',
      'tsm-price',
      formatCurrency(stock.dividendCost)
    );

    item.appendChild(details);

    if (affordable) {
      item.addEventListener('click', () => {
        this.onSelectStock(stock);
      });
    }

    return item;
  }

  createSelectedStockElement(stock) {
    const item = createElement('button', 'tsm-selected-stock');

    item.type = 'button';
    item.title = 'Click to remove from combination';

    const main = createElement('span', 'tsm-selected-main');

    addTextElement(
      main,
      'span',
      'tsm-selected-acronym',
      stock.acronym
    );

    const info = createElement('span', 'tsm-selected-info');

    addTextElement(
      info,
      'span',
      'tsm-selected-company',
      stock.name
    );

    addTextElement(
      info,
      'span',
      'tsm-selected-benefit',
      stock.benefit
    );

    addTextElement(
      info,
      'span',
      'tsm-selected-cycle',
      formatPayoutCycle(stock.payoutCycle)
    );

    main.appendChild(info);
    item.appendChild(main);

    const details = createElement('span', 'tsm-selected-details');

    addTextElement(
      details,
      'span',
      'tsm-selected-shares',
      formatShares(stock.benefitShares)
    );

    addTextElement(
      details,
      'span',
      'tsm-selected-cost',
      formatCurrency(stock.dividendCost)
    );

    item.appendChild(details);

    item.addEventListener('click', () => {
      this.onRemoveStock(stock);
    });

    return item;
  }

  createCombinationSummary() {
    const summary = createElement(
      'div',
      'tsm-combination-summary'
    );

    const costRow = createElement('div');

    addTextElement(
      costRow,
      'span',
      '',
      'Combination cost'
    );

    addTextElement(
      costRow,
      'strong',
      '',
      formatCurrency(this.portfolio.selectedCost)
    );

    summary.appendChild(costRow);

    const remainingRow = createElement(
      'div',
      'tsm-combination-remaining'
    );

    addTextElement(
      remainingRow,
      'span',
      '',
      'Remaining'
    );

    addTextElement(
      remainingRow,
      'strong',
      '',
      formatCurrency(this.portfolio.availableBudget)
    );

    summary.appendChild(remainingRow);

    return summary;
  }

  renderPortfolio() {
    this.ui.portfolioValue.textContent = formatCurrency(
      this.portfolio.totalValue
    );

    this.ui.portfolioRemaining.textContent = formatCurrency(
      this.portfolio.availableBudget
    );

    this.ui.portfolio.classList.toggle(
      'tsm-budget-negative',
      this.portfolio.availableBudget < 0
    );
  }

  renderStocks() {
    const fragment = document.createDocumentFragment();
    const stocks = this.portfolio.sortedStocks;

    this.ui.stockCount.textContent = `${stocks.length} stocks`;

    stocks
      .filter(stock => !this.portfolio.isSelected(stock))
      .forEach(stock => {
        fragment.appendChild(this.createStockElement(stock));
      });

    this.ui.stockList.replaceChildren(fragment);
  }

  renderCombination() {
    const selectedStocks = this.portfolio.selectedStocks;
    const fragment = document.createDocumentFragment();

    if (!selectedStocks.length) {
      fragment.appendChild(
        createElement(
          'div',
          'tsm-empty',
          'Select an affordable stock to build your combination.'
        )
      );

      this.ui.combinationList.replaceChildren(fragment);
      return;
    }

    selectedStocks.forEach(stock => {
      fragment.appendChild(
        this.createSelectedStockElement(stock)
      );
    });

    fragment.appendChild(this.createCombinationSummary());

    this.ui.combinationList.replaceChildren(fragment);
  }

  render() {
    if (!this.element) {
      return;
    }

    this.renderPortfolio();
    this.renderCombination();
    this.renderStocks();
  }
}
