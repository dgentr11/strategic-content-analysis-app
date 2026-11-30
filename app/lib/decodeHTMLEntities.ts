// WP REST API returns titles (and other rendered fields) HTML-encoded,
// e.g. "Smith &amp; Jones" instead of "Smith & Jones". Decode before display.
function decodeHtmlEntities(text: string): string {
  if (typeof window === 'undefined') return text;
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  return textarea.value;
}

export { decodeHtmlEntities };