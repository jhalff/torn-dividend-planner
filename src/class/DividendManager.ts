import DividendManagerResizer from './DividendManagerResizer.ts';
import type Stock from './Stock.ts';
import type Portfolio from './Portfolio.ts';
import appState from './AppState.ts';

import { addStyles } from '../util/dom.ts';
import { formatCurrency, formatShares, formatPayoutCycle } from '../util/formatter.ts';

import managerTemplate from '../template/manager.html?raw';
import stockTemplate from '../template/stock.html?raw';
import selectedStockTemplate from '../template/selected-stock.html?raw';
import combinationSummaryTemplate from '../template/combination-summary.html?raw';
import emptyStateTemplate from '../template/empty-state.html?raw';

import styles from '../style/styles.scss?inline';

interface DividendManagerOptions {
  portfolio: Portfolio;
  onSelectStock: (stock: Stock) => void;
  onRemoveStock: (stock: Stock) => void;
}

interface DividendManagerUI {
  stockCount: HTMLElement;
  toggle: HTMLButtonElement;
  portfolio: HTMLElement;
  portfolioValue: HTMLElement;
  portfolioRemaining: HTMLElement;
  portfolioCash: HTMLElement;
  portfolioTotal: HTMLElement;
  stockList: HTMLElement;
  combinationList: HTMLElement;
}

const STOCK_MARKET_TEST_ID = '[data-testid*="stock-market" i]';
const STOCK_MARKET_CLASS = '[class*="stockMarket___"]';
const STOCK_NAME_SELECTOR = '[data-name="nameTab"]';

const templates = {
  manager: parseTemplate(managerTemplate),
  stock: parseTemplate(stockTemplate),
  selectedStock: parseTemplate(selectedStockTemplate),
  combinationSummary: parseTemplate(combinationSummaryTemplate),
  emptyState: parseTemplate(emptyStateTemplate)
};

export default class DividendManager {
  portfolio: Portfolio;
  onSelectStock: (stock: Stock) => void;
  onRemoveStock: (stock: Stock) => void;
  resizer: DividendManagerResizer | null;
  unsubscribeFromAppState: (() => void) | null;
  element: HTMLDivElement | null;
  stockMarketElement: Element | null;
  ui!: DividendManagerUI;

  constructor({ portfolio, onSelectStock, onRemoveStock }: DividendManagerOptions) {
    this.portfolio = portfolio;
    this.onSelectStock = onSelectStock;
    this.onRemoveStock = onRemoveStock;
    this.resizer = null;
    this.unsubscribeFromAppState = null;
    this.element = null;
    this.stockMarketElement = null;
  }

  mount(): boolean {
    if (this.element) {
      return true;
    }

    const managerElement = cloneTemplate<HTMLDivElement>(templates.manager);
    const stockMarketElement = getStockMarketElement();
    if (!stockMarketElement?.parentElement) {
      return false;
    }

    const stockMarketHeader = stockMarketElement.previousElementSibling;
    stockMarketHeader?.matches('ul.title-black') ?
      stockMarketHeader.parentElement?.insertBefore(managerElement, stockMarketHeader) :
      stockMarketElement.parentElement.insertBefore(managerElement, stockMarketElement);


    this.element = managerElement;
    this.stockMarketElement = stockMarketElement;

    this.cacheUIElements();

    this.resizer = new DividendManagerResizer({ element: managerElement, handle: '.tsm__resize-handle', property: '--max-height', minHeight: 120, maxHeight: 700 });
    this.resizer.initialize();

    addStyles('torn-dividend-manager-style', styles);
    this.bindEvents();
    this.observeAppState();

    return true;
  }

  cacheUIElements(): void {
    const element = this.element;
    if (!element) {
      throw new Error('Cannot cache UI elements before mounting the manager.');
    }

    this.ui = {
      stockCount: getRequiredElement<HTMLElement>(element, '.tsm__header-count'),
      toggle: getRequiredElement<HTMLButtonElement>(element, '.tsm__toggle'),
      portfolio: getRequiredElement<HTMLElement>(element, '.tsm__portfolio'),
      portfolioValue: getRequiredElement<HTMLElement>(element, '.tsm__portfolio-value-amount'),
      portfolioRemaining: getRequiredElement<HTMLElement>(element, '.tsm__portfolio-remaining-amount'),
      portfolioCash: getRequiredElement<HTMLElement>(element, '.tsm__portfolio-cash-amount'),
      portfolioTotal: getRequiredElement<HTMLElement>(element, '.tsm__portfolio-total-amount'),
      stockList: getRequiredElement<HTMLElement>(element, '.tsm__stock-list'),
      combinationList: getRequiredElement<HTMLElement>(element, '.tsm__combination-list')
    };
  }

  bindEvents(): void {
    const element = this.element;
    if (!element) {
      return;
    }

    this.ui.toggle.addEventListener('click', () => {
      const isCollapsed = element.classList.toggle('tsm--collapsed');

      this.ui.toggle.textContent = isCollapsed ? '▼' : '▲';
      this.ui.toggle.setAttribute('aria-expanded', String(!isCollapsed));
      this.ui.toggle.setAttribute('aria-label', isCollapsed ? 'Expand stock manager' : 'Collapse stock manager');
    });
  }

  observeAppState(): void {
    this.unsubscribeFromAppState?.();

    const updateState = (): void => {
      this.element?.classList.toggle('is-flying', appState.isFlying);
    };

    this.unsubscribeFromAppState = appState.subscribe(updateState);

    updateState();
  }

  createStockElement(stock: Stock): HTMLButtonElement {
    const item = cloneTemplate<HTMLButtonElement>(templates.stock);
    const affordable = this.portfolio.canAfford(stock);

    item.classList.add(affordable ? 'tsm__stock--affordable' : 'tsm__stock--unaffordable');
    item.disabled = !affordable;

    setStockImage(getRequiredElement<HTMLElement>(item, '.tsm__stock-image'), stock.acronym);
    getRequiredElement<HTMLElement>(item, '.tsm__stock-company').textContent = `(${stock.acronym}) ${stock.name}`;
    getRequiredElement<HTMLElement>(item, '.tsm__stock-benefit').textContent = stock.benefit;
    getRequiredElement<HTMLElement>(item, '.tsm__stock-cycle').textContent = formatPayoutCycle(stock.payoutCycle);
    getRequiredElement<HTMLElement>(item, '.tsm__stock-shares').textContent = formatShares(stock.benefitShares);
    getRequiredElement<HTMLElement>(item, '.tsm__stock-price').textContent = formatCurrency(stock.dividendCost);

    if (affordable) {
      item.addEventListener('click', () => {
        this.onSelectStock(stock);
      });
    }

    return item;
  }

  createSelectedStockElement(stock: Stock): HTMLButtonElement {
    const item = cloneTemplate<HTMLButtonElement>(templates.selectedStock);

    setStockImage(getRequiredElement<HTMLElement>(item, '.tsm__selected-image'), stock.acronym);
    getRequiredElement<HTMLElement>(item, '.tsm__selected-company').textContent = stock.name;
    getRequiredElement<HTMLElement>(item, '.tsm__selected-benefit').textContent = stock.benefit;
    getRequiredElement<HTMLElement>(item, '.tsm__selected-cycle').textContent = formatPayoutCycle(stock.payoutCycle);
    getRequiredElement<HTMLElement>(item, '.tsm__selected-shares').textContent = formatShares(stock.benefitShares);
    getRequiredElement<HTMLElement>(item, '.tsm__selected-cost').textContent = formatCurrency(stock.dividendCost);

    item.addEventListener('click', () => {
      this.onRemoveStock(stock);
    });

    return item;
  }

  createCombinationSummary(): HTMLDivElement {
    const summary = cloneTemplate<HTMLDivElement>(templates.combinationSummary);

    getRequiredElement<HTMLElement>(summary, '.tsm__combination-cost').textContent = formatCurrency(this.portfolio.selectedCost);
    getRequiredElement<HTMLElement>(summary, '.tsm__remaining-budget').textContent = formatCurrency(this.portfolio.availableBudget);

    return summary;
  }

  renderPortfolio(): void {
    this.ui.portfolioValue.textContent = formatCurrency(this.portfolio.totalValue);
    this.ui.portfolioCash.textContent = formatCurrency(this.portfolio.cashBalance);
    this.ui.portfolioTotal.textContent = formatCurrency(this.portfolio.totalBalance);
    this.ui.portfolioRemaining.textContent = formatCurrency(this.portfolio.availableBudget);
    this.ui.portfolio.classList.toggle('tsm__portfolio--budget-negative', this.portfolio.availableBudget < 0);
  }

  renderStocks(): void {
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

  renderCombination(): void {
    const selectedStocks = this.portfolio.selectedStocks;
    const fragment = document.createDocumentFragment();

    if (!selectedStocks.length) {
      fragment.appendChild(cloneTemplate<HTMLDivElement>(templates.emptyState));

      this.ui.combinationList.replaceChildren(fragment);

      return;
    }

    selectedStocks.forEach(stock => {
      fragment.appendChild(this.createSelectedStockElement(stock));
    });

    fragment.appendChild(this.createCombinationSummary());

    this.ui.combinationList.replaceChildren(fragment);
  }

  render(): void {
    if (!this.element) {
      return;
    }

    this.renderPortfolio();
    this.renderCombination();
    this.renderStocks();
  }
}

function getStockMarketElement(): Element | null {
  const stockMarket = document.querySelector(STOCK_MARKET_TEST_ID) || document.querySelector(STOCK_MARKET_CLASS);
  if (stockMarket) {
    return stockMarket;
  }

  return document.querySelector(STOCK_NAME_SELECTOR)?.parentElement ?? null;
}

function setStockImage(element: HTMLElement, acronym: string): void {
  const image = document.createElement('img');

  image.src = `/images/v2/stock-market/dark-mode/logos/${acronym}.svg`;
  image.alt = acronym;

  element.replaceChildren(image);
}

function getRequiredElement<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Required element not found: ${selector}`);
  }

  return element;
}

function parseTemplate(html: string): HTMLTemplateElement {
  const template = document.createElement('template');
  template.innerHTML = html;

  return template;
}

function cloneTemplate<T extends HTMLElement>(template: HTMLTemplateElement): T {
  return template.content.firstElementChild!.cloneNode(true) as T;
}
