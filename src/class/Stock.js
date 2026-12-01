import dividendData from '../data/dividends.json';
import stockAcronyms from '../data/acronyms.json';

const DIVIDEND_DATA = dividendData;
const STOCK_ACRONYMS = stockAcronyms;

const STOCK_SELECTOR = '[data-name="nameTab"]';

export default class Stock {
  constructor({ acronym, name, price, ownedShares, dividend }) {
    this.acronym = acronym;
    this.name = name;
    this.price = price;
    this.ownedShares = ownedShares;
    this.benefit = dividend.benefit;
    this.benefitShares = dividend.shares;
    this.payoutCycle = dividend.payoutCycle;
  }

  get ownedValue() {
    return this.price * this.ownedShares;
  }

  get dividendCost() {
    return this.price * this.benefitShares;
  }

  static getAvailableStocks() {
    const elements = new Set();

    document.querySelectorAll(STOCK_SELECTOR).forEach(nameElement => {
      const stockElement = nameElement.closest('ul');

      if (stockElement) {
        elements.add(stockElement);
      }
    });

    return [...elements]
      .map(element => Stock.fromElement(element))
      .filter(Boolean);
  }

  static fromElement(element) {
    const nameElement = element.querySelector('[data-name="nameTab"]');
    const priceElement = element.querySelector('[data-name="priceTab"]');
    const ownedElement = element.querySelector('[data-name="ownedTab"]');

    if (!nameElement || !priceElement || !ownedElement) {
      return null;
    }

    const name = nameElement.textContent
      .trim()
      .replace(/^\([A-Z]+\)\s*/, '')
      .trim();

    const acronym =
      nameElement.dataset.acronym ||
      nameElement.querySelector('[data-acronym]')?.dataset.acronym ||
      STOCK_ACRONYMS[name];

    if (!acronym) {
      return null;
    }

    const priceMatch = priceElement.textContent.match(/[\d,]+(?:\.\d+)?/);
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
      dividend,
    });
  }

  static parseNumber(value) {
    if (typeof value !== 'string' || !value.trim()) {
      return 0;
    }

    const number = Number(value.replace(/[$,]/g, '').trim());

    return Number.isFinite(number) ? number : 0;
  }
}
