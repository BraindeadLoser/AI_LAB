export function renderLog(entry) {
  const consoleDiv = document.getElementById("logs-content");

  if (!consoleDiv) return;

  const line = document.createElement("pre");
  line.textContent = JSON.stringify(entry, null, 2);

  consoleDiv.appendChild(line);
  consoleDiv.scrollTop = consoleDiv.scrollHeight;
}