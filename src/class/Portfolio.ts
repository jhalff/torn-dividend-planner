import type Stock from './Stock.ts';

export default class Portfolio {
  selectedAcronyms: Set<string>;
  stocks: Stock[];

  constructor() {
    this.selectedAcronyms = new Set<string>();
    this.stocks = [];
  }

  get selectedStocks(): Stock[] {
    return this.stocks.filter(stock =>
      this.selectedAcronyms.has(stock.acronym)
    );
  }

  get sortedStocks(): Stock[] {
    return [...this.stocks].sort((a, b) =>
      (a.dividendCost ?? Infinity) -
      (b.dividendCost ?? Infinity)
    );
  }

  get totalValue(): number {
    return this.stocks.reduce(
      (total, stock) => total + stock.ownedValue,
      0
    );
  }

  get selectedCost(): number {
    return this.selectedStocks.reduce(
      (total, stock) => total + stock.dividendCost,
      0
    );
  }

  get availableBudget(): number {
    return this.totalValue - this.selectedCost;
  }

  update(stocks: Stock[]): void {
    this.stocks = stocks;
  }

  remove(stock: Stock): boolean {
    return this.selectedAcronyms.delete(stock.acronym);
  }

  isSelected(stock: Stock): boolean {
    return this.selectedAcronyms.has(stock.acronym);
  }

  canAfford(stock: Stock): boolean {
    return (
      Number.isFinite(stock.dividendCost) &&
      stock.dividendCost > 0 &&
      stock.dividendCost <= this.availableBudget
    );
  }

  select(stock: Stock): boolean {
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
