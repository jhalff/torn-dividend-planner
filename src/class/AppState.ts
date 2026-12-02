interface PlayerState {
  isFlying: boolean;
}

type StateListener = (state: Readonly<PlayerState>) => void;

class AppState {
  private state: PlayerState = {
    isFlying: false
  };

  private listeners = new Set<StateListener>();

  get isFlying(): boolean {
    return this.state.isFlying;
  }

  setFlying(value: boolean): void {
    if (this.state.isFlying === value) {
      return;
    }

    this.state.isFlying = value;
    this.notify();
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach(listener => {
      listener(this.state);
    });
  }
}

export default new AppState();
