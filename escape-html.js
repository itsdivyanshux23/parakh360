function escapeHtml(value) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  return String(value ?? "").replace(/[&<>"']/g, (character) => entities[character]);
}

if (typeof window !== "undefined") {
  window.escapeHtml = escapeHtml;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { escapeHtml };
}
