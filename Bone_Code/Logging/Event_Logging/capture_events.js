
export function captureClickEvent(e) {
  const target = e.target.closest(
    `
      #sendBtn,
      #newChatBtn,
      #devToggle,
      #consoleToggleBtn,
      .resize-handle,
      .conversation-item,
      [data-action],
      button,
      [id]
    `
  );

  const entry = {
    type: "CLICK",
    event: "ui_interaction",
    details: {}
  };

  if (!target) {
    entry.details.target = "unknown";
    return entry;
  }

  switch (target.id) {
    case "sendBtn":
      entry.event = "send_button";
      break;
    case "newChatBtn":
      entry.event = "new_chat_button";
      break;
    case "devToggle":
      entry.event = "dev_toggle";
      break;
    case "consoleToggleBtn":
      entry.event = "console_toggle";
      break;
  }

  if (target.classList.contains("resize-handle")) {
    entry.event = "sidebar_resize";
  }

  if (target.classList.contains("conversation-item")) {
    entry.event = "conversation_select";
  }

  if (target.dataset?.action) {
    entry.event = target.dataset.action;
  }

  entry.details = {
    target:
      target.id ||
      target.dataset?.action ||
      target.className ||
      target.tagName
  };

  return entry;
}

export function captureUserMessageEvent(content, index) {
  return {
    type: "USER_MESSAGE",
    event: `message_${index}`,
    details: { content, index }
  };
}

export function captureAIMessageEvent(content, index) {
  return {
    type: "AI_MESSAGE",
    event: `message_${index}`,
    details: { content, index }
  };
}

export function captureErrorEvent(err) {
  return {
    type: "ERROR",
    event: "runtime",
    details: {
      message: err.message || "unknown",
      file: err.filename || "unknown",
      line: err.lineno || "unknown",
      col: err.colno || "unknown"
    }
  };
}

export function captureUnhandledPromiseEvent(event) {
  return {
    type: "ERROR",
    event: "unhandled_promise",
    details: {
      reason:
        event.reason?.message ||
        String(event.reason)
    }
  };
}
