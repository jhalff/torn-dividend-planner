import { addStyles } from '../util/dom.js';
import { formatCurrency, formatShares, formatPayoutCycle } from '../util/formatter.js';

import managerTemplate from '../template/manager.html?raw';
import stockTemplate from '../template/stock.html?raw';
import selectedStockTemplate from '../template/selected-stock.html?raw';
import combinationSummaryTemplate from '../template/combination-summary.html?raw';
import emptyStateTemplate from '../template/empty-state.html?raw';

import styles from '../style/styles.css?raw';

const STOCK_MARKET_TEST_ID = '[data-testid*="stock-market" i]';
const STOCK_MARKET_CLASS = '[class*="stockMarket___"]';
const STOCK_NAME_SELECTOR = '[data-name="nameTab"]';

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

    const template = document.createElement('template');
    template.innerHTML = managerTemplate;

    const managerElement = template.content.firstElementChild.cloneNode(true);
    const stockMarketElement = getStockMarketElement();

    if (!stockMarketElement?.parentElement) {
      return false;
    }

    stockMarketElement.parentElement.insertBefore(managerElement, stockMarketElement);
    this.element = managerElement;

    this.cacheUIElements();
    addStyles('torn-dividend-manager-style', styles);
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
    const template = document.createElement('template');
    template.innerHTML = stockTemplate;

    const item = template.content.firstElementChild.cloneNode(true);
    const affordable = this.portfolio.canAfford(stock);

    item.classList.add(affordable ? 'tsm-affordable' : 'tsm-unaffordable');
    item.disabled = !affordable;
    item.title = affordable ? 'Click to add to combination' : 'Not enough funds';

    item.querySelector('.tsm-acronym').textContent = stock.acronym;
    item.querySelector('.tsm-company').textContent = stock.name;
    item.querySelector('.tsm-benefit').textContent = stock.benefit;
    item.querySelector('.tsm-cycle').textContent = formatPayoutCycle(stock.payoutCycle);
    item.querySelector('.tsm-shares').textContent = formatShares(stock.benefitShares);
    item.querySelector('.tsm-price').textContent = formatCurrency(stock.dividendCost);

    if (affordable) {
      item.addEventListener('click', () => {
        this.onSelectStock(stock);
      });
    }

    return item;
  }

  createSelectedStockElement(stock) {
    const template = document.createElement('template');
    template.innerHTML = selectedStockTemplate;

    const item = template.content.firstElementChild.cloneNode(true);
    item.title = 'Click to remove from combination';

    item.querySelector('.tsm-selected-acronym').textContent = stock.acronym;
    item.querySelector('.tsm-selected-company').textContent = stock.name;
    item.querySelector('.tsm-selected-benefit').textContent = stock.benefit;
    item.querySelector('.tsm-selected-cycle').textContent = formatPayoutCycle(stock.payoutCycle);
    item.querySelector('.tsm-selected-shares').textContent = formatShares(stock.benefitShares);
    item.querySelector('.tsm-selected-cost').textContent = formatCurrency(stock.dividendCost);

    item.addEventListener('click', () => {
      this.onRemoveStock(stock);
    });

    return item;
  }


  createCombinationSummary() {
    const template = document.createElement('template');
    template.innerHTML = combinationSummaryTemplate;

    const summary = template.content.firstElementChild.cloneNode(true);
    summary.querySelector('.tsm-combination-cost').textContent = formatCurrency(this.portfolio.selectedCost);
    summary.querySelector('.tsm-remaining-budget').textContent = formatCurrency(this.portfolio.availableBudget);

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
      const template = document.createElement('template');
      template.innerHTML = emptyStateTemplate;

      fragment.appendChild(template.content.firstElementChild.cloneNode(true));
      this.ui.combinationList.replaceChildren(fragment);

      return;
    }

    selectedStocks.forEach(stock => {
      fragment.appendChild(this.createSelectedStockElement(stock));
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

function getStockMarketElement() {
  const stockMarket =
    document.querySelector(STOCK_MARKET_TEST_ID) ||
    document.querySelector(STOCK_MARKET_CLASS);

  if (stockMarket) {
    return stockMarket;
  }

  return document.querySelector(STOCK_NAME_SELECTOR)?.parentElement;
}
