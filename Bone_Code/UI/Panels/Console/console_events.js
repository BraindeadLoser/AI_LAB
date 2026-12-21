export class ConsoleEvents extends EventTarget {

  on(event, handler) {
    this.addEventListener(event, (e) => {
      handler(e.detail);
    });
  }

  emit(event, data) {
    this.dispatchEvent(
      new CustomEvent(event, {
        detail: data
      })
    );
  }
}