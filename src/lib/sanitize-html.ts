/**
 * Sanitizes rich HTML blog content by stripping executable tags,
 * inline event handlers, and unsafe URI schemes.
 */
export function sanitizeBlogHtml(html: string): string {
  if (!html) return "";

  return html
    // Remove script, style, iframe, object, embed, form, meta, link tags and their contents where applicable
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/<(object|embed|form|meta|link|base)\b[^>]*>/gi, "")
    .replace(/<\/(object|embed|form)>/gi, "")
    // Remove inline event handlers (onclick, onerror, onload, etc.)
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    // Neutralize javascript: and data:text/html URIs in href/src
    .replace(
      /(href|src)\s*=\s*(["'])\s*(?:javascript:|vbscript:|data:text\/html)[^"']*\2/gi,
      '$1="#"'
    )
    .trim();
}

export function isHtmlContent(content: string): boolean {
  return /<\/?(p|h[1-6]|div|ul|ol|li|blockquote|strong|em|br|a|img|hr|span|b|i|u|s)\b[^>]*>/i.test(
    content
  );
}
