type Listener = (...args: any[]) => void;
export class EventEmitter {
  private listeners: Record<string, Listener[]> = {};
  on(event: string, listener: Listener) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(listener);
  }
  emit(event: string, ...args: any[]) {
    (this.listeners[event] || []).forEach((fn) => fn(...args));
  }
}
