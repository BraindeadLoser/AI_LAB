
import {
  captureClickEvent,
  captureUserMessageEvent,
  captureAIMessageEvent,
  captureErrorEvent,
  captureUnhandledPromiseEvent
} from "./capture_events.js";

import customConsole from "../../UI/Panels/Console/console.js";

// --------------------------------------------------
// Central Logging State
// --------------------------------------------------

let isDevMode = false;

// --------------------------------------------------
// Synchronize Develop Mode with Main Process
// --------------------------------------------------

async function syncDevMode() {
  try {
    isDevMode = await window.ipc.getDevelopMode();

    customConsole.setDevelopMode(isDevMode);

    return isDevMode;
  } catch (err) {
    console.error("Failed to sync dev mode:", err);
    return false;
  }
}

// --------------------------------------------------
// Develop Mode Controls
// --------------------------------------------------

async function enableDevMode() {
  await window.ipc.enableDevelopMode();

  isDevMode = true;
  customConsole.setDevelopMode(true);
}

async function disableDevMode() {
  await window.ipc.disableDevelopMode();

  isDevMode = false;
  customConsole.setDevelopMode(false);
}

// --------------------------------------------------
// Central Event Coordinator
// --------------------------------------------------

async function addLog(entry) {
  if (!isDevMode || !entry) return;

  // 1. Deliver event to Console
  try {
    customConsole.log(
      entry.type || "UNKNOWN",
      entry.event || "unknown",
      entry.details || {}
    );
  } catch (err) {
    console.error("Console logging failed:", err);
  }

  // 2. Persist event through Electron IPC
  try {
    await window.ipc.addLog({
      type: entry.type || "UNKNOWN",
      event: entry.event || "",
      details: entry.details || {}
    });
  } catch (err) {
    console.error("IPC log failed:", err);
  }
}

// --------------------------------------------------
// UI Click Events
// --------------------------------------------------

document.addEventListener("click", (e) => {
  const entry = captureClickEvent(e);
  addLog(entry);
}, true);

// --------------------------------------------------
// User Message Events
// --------------------------------------------------

function captureUserMessage(content, index) {
  const entry = captureUserMessageEvent(content, index);
  addLog(entry);
}

// --------------------------------------------------
// AI Message Events
// --------------------------------------------------

function captureAIMessage(content, index) {
  const entry = captureAIMessageEvent(content, index);
  addLog(entry);
}

// --------------------------------------------------
// Runtime Errors
// --------------------------------------------------

function captureError(err) {
  addLog(captureErrorEvent(err));
}

window.addEventListener("error", captureError);

// --------------------------------------------------
// Unhandled Promise Rejections
// --------------------------------------------------

window.addEventListener("unhandledrejection", (event) => {
  addLog(captureUnhandledPromiseEvent(event));
});

// --------------------------------------------------
// Application Lifecycle
// --------------------------------------------------

window.addEventListener("DOMContentLoaded", () => {
  addLog({
    type: "SYSTEM",
    event: "renderer_loaded",
    details: {
      url: window.location.href
    }
  });
});

// --------------------------------------------------
// Public API
// --------------------------------------------------

export {
  addLog,
  captureUserMessage,
  captureAIMessage,
  enableDevMode,
  disableDevMode,
  syncDevMode
};
