
import {
  createLogEntry
} from "./console_logger.js";

import {
  renderLog
} from "./console_renderer.js";

import {
  renderDiff
} from "./console_diff.js";

import {
  ConsoleEvents
} from "./console_events.js";

class Console {
  constructor() {
    this.isDevelopMode = false;
    this.events = new ConsoleEvents();
  }

  setDevelopMode(state) {
    this.isDevelopMode = state;
  }

  getDevelopMode() {
    return this.isDevelopMode;
  }

  log(level, source, payload) {
    const entry = createLogEntry(
      level,
      source,
      payload,
      this.isDevelopMode
    );

    if (!entry) return;

    this.events.emit("log", entry);
    renderLog(entry);
  }

  on(event, handler) {
    this.events.on(event, handler);
  }

  emit(event, data) {
    this.events.emit(event, data);
  }

  render(entry) {
    renderLog(entry);
  }

  renderDiff(originalContent, patchedContent, file) {
    renderDiff(originalContent, patchedContent, file);
  }
}

export default new Console();
