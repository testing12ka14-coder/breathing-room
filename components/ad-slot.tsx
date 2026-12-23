"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSlot() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT || "";
  // Fail closed until a separately reviewed CMP, consent-aware loader, and publisher approval exist.
  const enabled = false;

  useEffect(() => {
    if (!enabled) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers and unavailable inventory must not affect the planner.
    }
  }, [enabled]);

  // Keep the layout clean until the site is approved and real ad IDs exist.
  if (!enabled) return null;

  return (
    <div className="ad-slot" aria-label="Advertisement">
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight: 90 }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
