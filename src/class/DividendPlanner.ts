import Stock from './Stock.ts';
import Portfolio from './Portfolio.ts';
import DividendManager from './DividendManager.ts';
import PlayerStatusDetector from './PlayerStatusDetector.ts';

const STOCK_SELECTOR = '[data-name="nameTab"]';
const CASH_SELECTOR = '#user-money';
const INITIAL_RETRY_INTERVAL = 500;

export default class DividendPlanner {
  portfolio: Portfolio;
  manager: DividendManager;
  stockObserver: MutationObserver | null;
  cashObserver: MutationObserver | null;
  playerStatusDetector: PlayerStatusDetector;

  constructor() {
    this.portfolio = new Portfolio();
    this.manager = new DividendManager({
      portfolio: this.portfolio,
      onSelectStock: (stock: Stock) => this.selectStock(stock),
      onRemoveStock: (stock: Stock) => this.removeStock(stock)
    });
    this.stockObserver = null;
    this.cashObserver = null;
    this.playerStatusDetector = new PlayerStatusDetector();
  }

  initialize(): void {
    const stockNames = document.querySelectorAll(STOCK_SELECTOR);
    if (!stockNames.length) {
      setTimeout(() => this.initialize(), INITIAL_RETRY_INTERVAL);
      return;
    }

    if (!this.manager.mount()) {
      setTimeout(() => this.initialize(), INITIAL_RETRY_INTERVAL);
      return;
    }

    this.updateManager();
    this.observeStockMarket();
    this.observeCashBalance();
    this.playerStatusDetector.initialize();
  }

  updateManager(stocks: Stock[] = Stock.getAvailableStocks()): void {
    if (!stocks.length) {
      return;
    }

    this.portfolio.update(stocks, this.getCashBalance());
    this.manager.render();
  }

  selectStock(stock: Stock): void {
    const stocks = Stock.getAvailableStocks();
    this.portfolio.update(stocks, this.getCashBalance());

    if (this.portfolio.select(stock)) {
      this.manager.render();
    }
  }

  removeStock(stock: Stock): void {
    if (this.portfolio.remove(stock)) {
      this.updateManager();
    }
  }

  observeStockMarket(): void {
    if (this.stockObserver || !this.manager.stockMarketElement) {
      return;
    }

    this.stockObserver = new MutationObserver(() => {
      this.updateManager();
    });

    this.stockObserver.observe(this.manager.stockMarketElement, {
      attributes: true,
      attributeFilter: ['aria-label', 'data-acronym'],
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  observeCashBalance(): void {
    if (this.cashObserver) {
      return;
    }

    const cashElement = document.querySelector(CASH_SELECTOR);
    if (!cashElement) {
      return;
    }

    this.cashObserver = new MutationObserver(() => {
      this.updateManager();
    });

    this.cashObserver.observe(cashElement, {
      attributes: true,
      attributeFilter: ['data-money']
    });
  }

  getCashBalance(): number {
    const cashElement = document.querySelector<HTMLElement>(CASH_SELECTOR);
    const balance = Number(cashElement?.dataset.money);

    return Number.isFinite(balance) ? balance : 0;
  }
}
