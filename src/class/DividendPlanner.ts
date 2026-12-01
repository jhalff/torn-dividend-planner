
import Stock from './Stock.ts';
import Portfolio from './Portfolio.ts';
import DividendManager from './DividendManager.ts';

const STOCK_SELECTOR = '[data-name="nameTab"]';
const INITIAL_RETRY_INTERVAL = 500;

export default class DividendPlanner {
  portfolio: Portfolio;
  manager: DividendManager;
  stockObserver: MutationObserver | null;

  constructor() {
    this.portfolio = new Portfolio();
    this.manager = new DividendManager({
      portfolio: this.portfolio,
      onSelectStock: (stock: Stock) => this.selectStock(stock),
      onRemoveStock: (stock: Stock) => this.removeStock(stock)
    });
    this.stockObserver = null;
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
  }

  updateManager(stocks: Stock[] = Stock.getAvailableStocks()): void {
    if (!stocks.length) {
      return;
    }

    this.portfolio.update(stocks);
    this.manager.render();
  }

  selectStock(stock: Stock): void {
    const stocks = Stock.getAvailableStocks();
    this.portfolio.update(stocks);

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
}
