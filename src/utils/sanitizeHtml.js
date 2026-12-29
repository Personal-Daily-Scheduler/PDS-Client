import DOMPurify from "dompurify";

const sanitizeHtml = (html) => DOMPurify.sanitize(html, {
  USE_PROFILES: { html: true },
  FORBID_TAGS: ["style", "form"],
});

export default sanitizeHtml;
