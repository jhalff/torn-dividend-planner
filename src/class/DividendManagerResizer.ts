
interface DividendManagerResizerOptions {
  element: HTMLElement;
  handle: string;
  property?: string;
  minHeight?: number;
  maxHeight?: number;
}

export default class DividendManagerResizer {
  private element: HTMLElement;
  private handle: HTMLElement;
  private property: string;
  private minHeight: number;
  private maxHeight: number;
  private startY: number;
  private startHeight: number;
  private isResizing: boolean;

  constructor({ element, handle, property = '--max-height', minHeight = 121, maxHeight = 721 }: DividendManagerResizerOptions) {
    const handleElement = element.querySelector<HTMLElement>(handle);
    if (!handleElement) {
      throw new Error(`Resize handle "${handle}" was not found.`);
    }

    this.element = element;
    this.handle = handleElement;
    this.property = property;
    this.minHeight = minHeight;
    this.maxHeight = maxHeight;
    this.startY = 0;
    this.startHeight = 0;
    this.isResizing = false;
  }

  initialize(): void {
    this.handle.addEventListener('pointerdown', this.onPointerDown);
    this.handle.addEventListener('pointermove', this.onPointerMove);
    this.handle.addEventListener('pointerup', this.onPointerUp);
    this.handle.addEventListener('pointercancel', this.onPointerUp);
  }

  destroy(): void {
    this.handle.removeEventListener('pointerdown', this.onPointerDown);
    this.handle.removeEventListener('pointermove', this.onPointerMove);
    this.handle.removeEventListener('pointerup', this.onPointerUp);
    this.handle.removeEventListener('pointercancel', this.onPointerUp);

    this.element.classList.remove('tsm--resizing');
  }

  private onPointerDown = (event: PointerEvent): void => {
    if (event.button !== 0) {
      return;
    }

    event.preventDefault();

    this.startY = event.clientY;
    this.startHeight = this.getCurrentHeight();
    this.isResizing = true;

    this.handle.setPointerCapture(event.pointerId);
    this.element.classList.add('tsm--resizing');
  };

  private onPointerMove = (event: PointerEvent): void => {
    if (!this.isResizing) {
      return;
    }

    const difference = event.clientY - this.startY;
    const height = this.clampHeight(this.startHeight + difference);

    this.setHeight(height);
  };

  private onPointerUp = (): void => {
    if (!this.isResizing) {
      return;
    }

    this.isResizing = false;
    this.element.classList.remove('tsm--resizing');
  };

  private getCurrentHeight(): number {
    const value = getComputedStyle(this.element).getPropertyValue(this.property);

    return parseFloat(value) || this.minHeight;
  }

  private clampHeight(height: number): number {
    return Math.min(this.maxHeight, Math.max(this.minHeight, height));
  }

  private setHeight(height: number): void {
    this.element.style.setProperty(this.property, `${height}px`);
  }
}
