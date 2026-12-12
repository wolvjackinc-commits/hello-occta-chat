const BRAND = "OCCTA";
const SUFFIX = ` | ${BRAND}`;

/** One brand suffix, then keep the document title inside 30–65 characters when we can. */
export function buildDocumentTitle(title?: string): string {
  const fallback = "OCCTA — UK Broadband, 5G SIM & Digital Home Phone";
  const raw = (title ?? "").replace(/\s+/g, " ").trim();
  let full = !raw ? fallback : /occta/i.test(raw) ? raw : `${raw}${SUFFIX}`;
  full = full.replace(/(?:\s*\|\s*OCCTA){2,}$/i, SUFFIX);

  if (full.length > 65) {
    if (full.endsWith(SUFFIX)) {
      const room = 65 - SUFFIX.length;
      let base = full.slice(0, -SUFFIX.length).trim();
      if (base.length > room) {
        base = base.slice(0, room);
        const space = base.lastIndexOf(" ");
        if (space > 18) base = base.slice(0, space);
        base = base.replace(/[\s|—–\-:]+$/g, "");
      }
      full = `${base}${SUFFIX}`;
    } else {
      let cut = full.slice(0, 65);
      const space = cut.lastIndexOf(" ");
      if (space > 30) cut = cut.slice(0, space);
      full = cut.replace(/[\s|—–\-:]+$/g, "");
    }
  }

  return full;
}

/**
 * Meta descriptions should stay within the usual snippet length (160).
 * When a description is longer, end on the last complete sentence that fits
 * (if it is long enough to be useful); otherwise cut at a word and add "…",
 * so search snippets never stop mid-thought without a marker.
 */
export function fitMetaDescription(description: string): string {
  const clean = description.replace(/\s+/g, " ").trim();
  if (clean.length <= 160) return clean;
  const head = clean.slice(0, 161);
  const sentenceEnd = Math.max(head.lastIndexOf(". "), head.lastIndexOf("? "), head.lastIndexOf("! "));
  if (sentenceEnd >= 100) return clean.slice(0, sentenceEnd + 1);
  let cut = clean.slice(0, 159);
  const space = cut.lastIndexOf(" ");
  if (space >= 90) cut = cut.slice(0, space);
  return `${cut.replace(/[\s,;:.—–-]+$/g, "")}…`;
}
