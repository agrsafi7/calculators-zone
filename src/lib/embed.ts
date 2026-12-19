// Embeddable calculators (19 Dec 2026): every calculator also lives at
// /embed/<category>/<slug> as a compact, calculator-only view (no site
// nav, footer or ads) that other sites can iframe. Embed pages are
// noindex with a canonical to the main calculator page, are excluded
// from the sitemap, and carry a visible attribution link back here.
// Framing is allowed for /embed/* only — see the headers split in
// vercel.json (everything else keeps X-Frame-Options: SAMEORIGIN).

export const SITE_ORIGIN = "https://thecalculator.us";

export const calculatorPath = (categorySlug: string, slug: string) =>
  `/${categorySlug}/${slug}`;

export const embedPath = (categorySlug: string, slug: string) =>
  `/embed/${categorySlug}/${slug}`;

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * Copy-paste iframe snippet for a calculator. The attribution paragraph
 * under the iframe is part of the snippet on purpose: it credits
 * TheCalculator.us on the embedding page even if the iframe is blocked.
 */
export function embedSnippet(
  name: string,
  categorySlug: string,
  slug: string,
  height = 600
): string {
  const embedUrl = `${SITE_ORIGIN}${embedPath(categorySlug, slug)}`;
  const pageUrl = `${SITE_ORIGIN}${calculatorPath(categorySlug, slug)}`;
  const safeName = escapeAttr(name);
  return (
    `<iframe src="${embedUrl}" title="${safeName}" width="100%" height="${height}" ` +
    `style="border:0;max-width:720px" loading="lazy"></iframe>\n` +
    `<p><a href="${pageUrl}">${safeName}</a> by ` +
    `<a href="${SITE_ORIGIN}/">TheCalculator.us</a></p>`
  );
}
