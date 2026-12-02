// Marketing attribution for checkout. Shoppers land on this site from tagged
// links (?utm_source=instagram&utm_campaign=holiday2026 ...), browse here, and
// only reach Shopify at checkout. We remember the last tagged visit and pass it
// to the cart permalink so Shopify can credit the order to that campaign.

export const ATTR_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "ttclid",
  "gclid",
] as const;

export type Attribution = Partial<Record<(typeof ATTR_KEYS)[number], string>>;

const STORE_KEY = "cc_attr";
const MAX_AGE_MS = 30 * 86_400_000; // 30 days, like Shopify's attribution window

/** Save the current URL's tracking params, if it has any (last tagged click wins). */
export function captureAttribution(): void {
  try {
    const q = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    for (const k of ATTR_KEYS) {
      const v = q.get(k);
      if (v) found[k] = v.slice(0, 100);
    }
    if (Object.keys(found).length === 0) return;
    localStorage.setItem(STORE_KEY, JSON.stringify({ at: Date.now(), params: found }));
  } catch {
    /* storage blocked: checkout still works, just untracked */
  }
}

/** The saved tracking params, or {} if none or expired. */
export function getAttribution(): Attribution {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return {};
    const { at, params } = JSON.parse(raw) as { at: number; params: Attribution };
    if (!at || Date.now() - at > MAX_AGE_MS) return {};
    return params ?? {};
  } catch {
    return {};
  }
}
