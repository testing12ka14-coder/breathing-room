"use client";

import { useEffect } from "react";
declare global { interface Window { adsbygoogle?: unknown[] } }

export default function AdSlot() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  const configured = !!client && /^ca-pub-\d+$/.test(client) && !!slot && /^\d+$/.test(slot);

  useEffect(() => {
    if (!configured) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); }
    catch { /* Ad blockers and unavailable inventory are normal; keep the page usable. */ }
  }, [configured]);

  if (!configured) return <div className="ad-slot" aria-label="Advertisement placeholder">ADVERTISEMENT SPACE · Ads appear here after approval and setup</div>;
  return <div className="ad-slot" style={{ border: 0, padding: 0 }}>
    <ins className="adsbygoogle" style={{ display: "block", minHeight: 90 }}
      data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
  </div>;
}
