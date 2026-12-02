import appState from './AppState.ts';

const TRAVEL_STATUS_SELECTOR = 'ul[class*="statusIcons"] a[aria-label^="Traveling from "]';

export default class PlayerStatusDetector {
  private observer: MutationObserver | null = null;

  initialize(): void {
    this.updateStatus();
    this.observeStatus();
  }

  updateStatus(): void {
    const travelIndicator = document.querySelector(
      TRAVEL_STATUS_SELECTOR
    );

    appState.setFlying(travelIndicator !== null);
  }

  observeStatus(): void {
    if (this.observer || !document.body) {
      return;
    }

    this.observer = new MutationObserver(() => {
      this.updateStatus();
    });

    this.observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['aria-label'],
      childList: true,
      subtree: true
    });
  }

  destroy(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}
