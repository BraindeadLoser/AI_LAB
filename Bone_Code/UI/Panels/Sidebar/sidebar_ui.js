
import { renderConversations } from "./conversation_renderer.js";

export { renderConversations };
export { toggleSidebar } from "./sidebar_toggle.js";
export { enableResize } from "./sidebar_resize.js";

export function initializeSidebar({
  toggleSidebar,
  newChat,
  renderArgs
}) {
  document
    .getElementById("toggleBtn")
    .addEventListener("click", toggleSidebar);

  document
    .getElementById("newChatBtn")
    .addEventListener("click", () => {
      newChat();
      renderConversations(renderArgs());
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
