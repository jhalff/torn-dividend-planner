import dividendData from '../data/dividends.json';
import stockAcronyms from '../data/acronyms.json';

export interface DividendData {
  benefit: string;
  shares: number;
  payoutCycle: number;
  incrementShares: number | null;
}

export interface StockOptions {
  acronym: string;
  name: string;
  price: number;
  ownedShares: number;
  dividend: DividendData;
}

const DIVIDEND_DATA: Record<string, DividendData> = dividendData;
const STOCK_ACRONYMS: Record<string, string> = stockAcronyms;
const STOCK_SELECTOR = '[data-name="nameTab"]';

export default class Stock {
  acronym: string;
  name: string;
  price: number;
  ownedShares: number;
  benefit: string;
  benefitShares: number;
  payoutCycle: number;

  constructor({ acronym, name, price, ownedShares, dividend }: StockOptions) {
    this.acronym = acronym;
    this.name = name;
    this.price = price;
    this.ownedShares = ownedShares;
    this.benefit = dividend.benefit;
    this.benefitShares = dividend.shares;
    this.payoutCycle = dividend.payoutCycle;
  }

  get ownedValue(): number {
    return this.price * this.ownedShares;
  }

  get dividendCost(): number {
    return this.price * this.benefitShares;
  }

  static getAvailableStocks(): Stock[] {
    const elements = new Set<HTMLUListElement>();

    document.querySelectorAll<HTMLElement>(STOCK_SELECTOR).forEach(nameElement => {
      const stockElement = nameElement.closest<HTMLUListElement>('ul');

      if (stockElement) {
        elements.add(stockElement);
      }
    });

    return [...elements]
      .map(element => Stock.fromElement(element))
      .filter((stock): stock is Stock => stock !== null);
  }

  static fromElement(element: HTMLUListElement): Stock | null {
    const nameElement = element.querySelector<HTMLElement>('[data-name="nameTab"]');
    const priceElement = element.querySelector<HTMLElement>('[data-name="priceTab"]');
    const ownedElement = element.querySelector<HTMLElement>('[data-name="ownedTab"]');

    if (!nameElement || !priceElement || !ownedElement) {
      return null;
    }

    const name = (nameElement.textContent ?? '')
      .trim()
      .replace(/^\([A-Z]+\)\s*/, '')
      .trim();

    const acronym =
      nameElement.dataset.acronym ||
      nameElement.querySelector<HTMLElement>('[data-acronym]')?.dataset.acronym ||
      STOCK_ACRONYMS[name];

    if (!acronym) {
      return null;
    }

    const priceMatch = (priceElement.textContent ?? '').match(/[\d,]+(?:\.\d+)?/);
    const price = Stock.parseNumber(priceMatch?.[0] ?? '');

    const ownedLabel = ownedElement.getAttribute('aria-label') || '';
    const sharesMatch = ownedLabel.match(/Owned:\s*([\d,]+)\s*shares/i);
    const ownedShares = Stock.parseNumber(sharesMatch?.[1] ?? '');

    const dividend = DIVIDEND_DATA[acronym];

    if (!dividend) {
      return null;
    }

    return new Stock({
      acronym,
      name,
      price,
      ownedShares,
      dividend
    });
  }

  static parseNumber(value: string): number {
    if (!value.trim()) {
      return 0;
    }

    const number = Number(value.replace(/[$,]/g, '').trim());

    return Number.isFinite(number) ? number : 0;
  }
}
