import type Stock from './Stock.ts';

export default class Portfolio {
  selectedAcronyms: Set<string>;
  stocks: Stock[];
  cashBalance: number;

  constructor() {
    this.selectedAcronyms = new Set<string>();
    this.stocks = [];
    this.cashBalance = 0;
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

  get totalBalance(): number {
    return this.totalValue + this.cashBalance;
  }

  get selectedCost(): number {
    return this.selectedStocks.reduce(
      (total, stock) => total + stock.dividendCost,
      0
    );
  }

  get availableBudget(): number {
    return this.totalBalance - this.selectedCost;
  }

  update(stocks: Stock[], cashBalance: number): void {
    this.stocks = stocks;
    this.cashBalance = cashBalance;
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