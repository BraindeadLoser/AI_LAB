import {
  deleteConversation as deleteStoredConversation,
  getAllConversations
} from "../../../js/conversations.js";


export function selectConversation({
  conv,
  setCurrentConversation,
  setMessages,
  setMessageSeq,
  chat,
  restoreMessages
}) {
  setCurrentConversation(conv);
  setMessages(conv.messages);
  setMessageSeq(0);

  chat.innerHTML = "";
  restoreMessages(conv.messages);
}


export function removeConversation({
  conv,
  currentConversation,
  setCurrentConversation,
  setMessages,
  setMessageSeq,
  chat,
  restoreMessages,
  createConversation
}) {
  deleteStoredConversation(conv.id);

  const remaining = getAllConversations();

  if (currentConversation.id !== conv.id) {
    return currentConversation;
  }

  const nextConv = remaining.length > 0
    ? remaining[0]
    : createConversation();

  setCurrentConversation(nextConv);
  setMessages(nextConv.messages);
  setMessageSeq(0);

  chat.innerHTML = "";
  restoreMessages(nextConv.messages);

  return nextConv;
}