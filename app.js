const chatForm = document.querySelector("#chatForm");
const messageInput = document.querySelector("#messageInput");
const chatLog = document.querySelector("#chatLog");

function addMessage(role, text) {
  const message = document.createElement("div");
  message.className = `message ${role}`;

  const label = document.createElement("strong");
  label.textContent = role === "user" ? "使用者" : "AI 助理";

  const content = document.createElement("span");
  content.textContent = text;

  message.append(label, content);
  chatLog.appendChild(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function buildAssistantReply(userMessage) {
  return `這是 AI 助理的示範回覆，我收到你的訊息了：「${userMessage}」`;
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const userMessage = messageInput.value.trim();
  if (!userMessage) {
    return;
  }

  addMessage("user", userMessage);
  addMessage("assistant", buildAssistantReply(userMessage));
  messageInput.value = "";
  messageInput.focus();
});
