import DiffEngine from "../../../Algorithms/diff_algorithm/diff_engine.js";

const diffEngine = new DiffEngine();

export function renderDiff(originalContent, patchedContent, file) {
  const diffContent = document.getElementById("diff-content");
  if (!diffContent) return;

  const diffModel = diffEngine.buildDiffModel(
    originalContent,
    patchedContent
  );

  let html = "";
  html += `<div class="diff-file-header">File: ${escapeHtml(file)}</div>`;

  for (const item of diffModel) {
    if (item.type === "unchanged") {
      html += `<div class="diff-line">${escapeHtml(item.text)}</div>`;
    }

    if (item.type === "removed") {
      html += `<div class="diff-line removed">${escapeHtml(item.text)}</div>`;
    }

    if (item.type === "added") {
      html += `<div class="diff-line added">${escapeHtml(item.text)}</div>`;
    }
  }

  diffContent.innerHTML = html;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}