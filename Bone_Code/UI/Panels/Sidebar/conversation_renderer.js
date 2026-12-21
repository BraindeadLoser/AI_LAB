import { getAllConversations } from "../../../js/conversations.js";
import { selectConversation } from "./conversation_actions.js";
import {
  createConversationMenu,
  toggleConversationMenu
} from "./sidebar_menu.js";

export function renderConversations({
  currentConversation,
  restoreMessages,
  setCurrentConversation,
  messages,
  setMessages,
  messageSeq,
  setMessageSeq,
  chat,
  addMessage,
  createConversation
}) {
  const list = document.getElementById("chatList");
  list.innerHTML = "";

  const conversations = getAllConversations();

  conversations.forEach(conv => {
    const item = document.createElement("div");

    item.className = "chat-item";
    item.dataset.action = "conversation_select";

    if (conv.id === currentConversation.id) {
      item.style.background = "#0a0b14";
    }

    const title = document.createElement("span");
    title.innerText = conv.title || "New Chat";

    const menuBtn = document.createElement("button");
    menuBtn.innerText = "⋯";
    menuBtn.style.float = "right";
    menuBtn.style.background = "transparent";
    menuBtn.style.color = "#ccc";
    menuBtn.style.border = "none";
    menuBtn.style.cursor = "pointer";

    item.appendChild(title);
    item.appendChild(menuBtn);

    const dropdown = createConversationMenu({
      conv,
      currentConversation,
      setCurrentConversation,
      setMessages,
      setMessageSeq,
      chat,
      restoreMessages,
      createConversation,
      renderConversations,
      renderArgs: {
        currentConversation,
        restoreMessages,
        setCurrentConversation,
        messages,
        setMessages,
        messageSeq,
        setMessageSeq,
        chat,
        addMessage,
        createConversation
      }
    });

    item.appendChild(dropdown);

    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleConversationMenu(dropdown);
    });

    item.addEventListener("click", () => {
      selectConversation({
        conv,
        setCurrentConversation,
        setMessages,
        setMessageSeq,
        chat,
        restoreMessages
      });

      renderConversations({
        currentConversation: conv,
        setCurrentConversation,
        restoreMessages,
        messages: conv.messages,
        setMessages,
        messageSeq,
        setMessageSeq,
        chat,
        addMessage,
        createConversation
      });

      dropdown.style.display = "none";
    });

    list.appendChild(item);
  });
}

document.addEventListener("click", (e) => {
  if (
    !e.target.closest(".dropdown-menu") &&
    !e.target.closest("button")
  ) {
    document.querySelectorAll(".dropdown-menu").forEach(menu => {
      menu.style.display = "none";
    });
  }
});
