
import { updateConversation } from "../../../js/conversations.js";
import { addLog } from "../../../Logging/Event_Logging/logSystem.js";
import { removeConversation } from "./conversation_actions.js";

export function createConversationMenu({
  conv,
  currentConversation,
  setCurrentConversation,
  setMessages,
  setMessageSeq,
  chat,
  restoreMessages,
  createConversation,
  renderConversations,
  renderArgs
}) {
  const dropdown = document.createElement("div");
  dropdown.className = "dropdown-menu";
  dropdown.style.display = "none";
  dropdown.style.position = "absolute";
  dropdown.style.background = "#2a2b32";
  dropdown.style.color = "white";
  dropdown.style.padding = "5px";
  dropdown.style.borderRadius = "4px";

  const delOption = document.createElement("div");
  delOption.innerText = "Delete";
  delOption.dataset.action = "delete_conversation";

  delOption.onclick = (e) => {
    e.stopPropagation();

    const nextCurrentConversation = removeConversation({
      conv,
      currentConversation,
      setCurrentConversation,
      setMessages,
      setMessageSeq,
      chat,
      restoreMessages,
      createConversation
    });

    renderConversations({
      ...renderArgs,
      currentConversation: nextCurrentConversation
    });
  };

  const renameOption = document.createElement("div");
  renameOption.innerText = "Rename";
  renameOption.dataset.action = "rename_conversation";

  renameOption.onclick = (e) => {
    e.stopPropagation();

    const input = document.createElement("input");
    input.type = "text";
    input.value = conv.title || "New Chat";
    input.style.width = "120px";

    dropdown.replaceChild(input, renameOption);

    input.addEventListener("click", (ev) => {
      ev.stopPropagation();
    });

    input.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter") return;

      const newTitle = input.value.trim();
      if (newTitle === "") return;

      const oldTitle = conv.title || "New Chat";

      conv.title = newTitle;
      updateConversation(conv.id, renderArgs.messages);

      addLog({
        type: "CHAT",
        event: "conversation_renamed",
        details: {
          conversationId: conv.id,
          oldTitle,
          newTitle
        }
      });

      renderConversations(renderArgs);
    });
  };

  dropdown.appendChild(delOption);
  dropdown.appendChild(renameOption);

  return dropdown;
}

export function toggleConversationMenu(dropdown) {
  dropdown.style.display =
    dropdown.style.display === "none" ? "block" : "none";
}
