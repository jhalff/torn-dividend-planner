import Stock from './class/Stock.js';
import Portfolio from './class/Portfolio.js';
import DividendManager from './class/DividendManager.js';

(function () {
  'use strict';

  const STOCK_SELECTOR = '[data-name="nameTab"]';
  const INITIAL_RETRY_INTERVAL = 500;
  const POLL_INTERVAL = 1000;

  const portfolio = new Portfolio();
  const manager = new DividendManager({
    portfolio: portfolio,
    onSelectStock: selectStock,
    onRemoveStock: removeStock
  });

  const currentPage = new URL(window.location.href);
  if (currentPage.searchParams.get('sid') !== 'stocks') {
    return;
  }

  function initialize() {
    const stockNames = document.querySelectorAll(STOCK_SELECTOR);

    if (!stockNames.length) {
      setTimeout(initialize, INITIAL_RETRY_INTERVAL);
      return;
    }

    if (!manager.mount()) {
      setTimeout(initialize, INITIAL_RETRY_INTERVAL);
      return;
    }

    updateManager();
    setTimeout(initialize, POLL_INTERVAL);
  }

  function updateManager(stocks = Stock.getAvailableStocks()) {
    if (!stocks.length) {
      return;
    }

    portfolio.update(stocks);
    manager.render();
  }

  function selectStock(stock) {
    const stocks = Stock.getAvailableStocks();
    portfolio.update(stocks);

    if (portfolio.select(stock)) {
      updateManager(stocks);
    }
  }

  function removeStock(stock) {
    if (portfolio.remove(stock)) {
      updateManager();
    }
  }

  initialize();
})();
