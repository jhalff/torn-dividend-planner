import Stock from './Stock.js';
import Portfolio from './Portfolio.js';
import DividendManager from './DividendManager.js';

const STOCK_SELECTOR = '[data-name="nameTab"]';
const INITIAL_RETRY_INTERVAL = 500;

export default class DividendPlanner {
  constructor() {
    this.portfolio = new Portfolio();
    this.manager = new DividendManager({
      portfolio: this.portfolio,
      onSelectStock: stock => this.selectStock(stock),
      onRemoveStock: stock => this.removeStock(stock)
    });
    this.stockObserver = null;
  }r

  initialize() {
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

  updateManager(stocks = Stock.getAvailableStocks()) {
    if (!stocks.length) {
      return;
    }

    this.portfolio.update(stocks);
    this.manager.render();
  }

  selectStock(stock) {
    const stocks = Stock.getAvailableStocks();

    this.portfolio.update(stocks);

    if (this.portfolio.select(stock)) {
      this.manager.render();
    }
  }

  removeStock(stock) {
    if (this.portfolio.remove(stock)) {
      this.updateManager();
    }
  }

  observeStockMarket() {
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
