export default class Portfolio {
  constructor() {
    this.selectedAcronyms = new Set();
    this.stocks = [];
  }

  get selectedStocks() {
    return this.stocks.filter(stock =>
      this.selectedAcronyms.has(stock.acronym)
    );
  }

  get sortedStocks() {
    return [...this.stocks].sort((a, b) =>
      (a.dividendCost ?? Infinity) -
      (b.dividendCost ?? Infinity)
    );
  }

  get totalValue() {
    return this.stocks.reduce(
      (total, stock) => total + stock.ownedValue,
      0
    );
  }

  get selectedCost() {
    return this.selectedStocks.reduce(
      (total, stock) => total + stock.dividendCost,
      0
    );
  }

  get availableBudget() {
    return this.totalValue - this.selectedCost;
  }

  update(stocks) {
    this.stocks = stocks;
  }

  remove(stock) {
    return this.selectedAcronyms.delete(stock.acronym);
  }

  isSelected(stock) {
    return this.selectedAcronyms.has(stock.acronym);
  }

  canAfford(stock) {
    return (
      Number.isFinite(stock.dividendCost) &&
      stock.dividendCost > 0 &&
      stock.dividendCost <= this.availableBudget
    );
  }

  select(stock) {
    if (this.isSelected(stock)) {
      return false;
    }

    const currentStock = this.stocks.find(
      item => item.acronym === stock.acronym
    );

    if (!currentStock || !this.canAfford(currentStock)) {
      return false;
    }

    this.selectedAcronyms.add(currentStock.acronym);

    return true;
  }
}