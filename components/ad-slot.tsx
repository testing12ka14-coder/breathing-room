/**
 * Advertising is intentionally disabled.
 * Do not add an ad request until publisher approval, a suitable certified
 * CMP/TCF setup, privacy disclosures, consent withdrawal and CSP review are
 * complete and the owner explicitly authorizes enabling ads.
 * This no-op prevents stale environment variables activating ad requests.
 */
export default function AdSlot() {
  return null;
}
