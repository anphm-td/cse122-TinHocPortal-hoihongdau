/**
 * Injects CSS text once per unique style id.
 * Avoids relative-URL CSS chunk 404s across GitHub Pages subpaths and /pages/*.html.
 */
export function injectStyleOnce(id, cssText) {
  if (typeof document === "undefined" || !cssText) return;
  if (document.getElementById(id)) return;
  const style = document.createElement("style");
  style.id = id;
  style.textContent = cssText;
  document.head.appendChild(style);
}
