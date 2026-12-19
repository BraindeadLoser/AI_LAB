import { createConversation } from "../js/conversations.js";
import { addLog } from "../js/logSystem.js";

export function newChat({
    chat,
    setCurrentConversation,
    setMessages,
    setMessageSeq
}) {

    const currentConversation =
        createConversation();

    setCurrentConversation(
        currentConversation
    );

    setMessages(
        currentConversation.messages
    );

    setMessageSeq(0);

    chat.innerHTML = "";

}