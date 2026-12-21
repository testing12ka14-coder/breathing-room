"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const measurementId = "G-4QLFGWJ0PT";
const consentKey = "mmf-analytics-consent-v1";

type Choice = "granted" | "denied" | null;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export function AnalyticsConsent() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(consentKey);
      if (saved === "granted" || saved === "denied") setChoice(saved);
    } catch {
      // Analytics remains disabled if browser storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (choice === "denied" && typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: "denied" });
    }
  }, [choice]);

  function choose(next: "granted" | "denied") {
    try {
      window.localStorage.setItem(consentKey, next);
      setChoice(next);
    } catch {
      setChoice("denied");
    }
  }

  function startAnalytics() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function (...args: unknown[]) {
      window.dataLayer.push(args);
    };
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", measurementId);
  }

  return (
    <>
      {ready && choice === "granted" && (
        <Script
          src={"https://www.googletagmanager.com/gtag/js?id=" + measurementId}
          strategy="afterInteractive"
          onLoad={startAnalytics}
        />
      )}

      {ready && choice === null && (
        <section
          aria-label="Analytics privacy choices"
          style={{
            position: "fixed",
            zIndex: 1000,
            left: 16,
            right: 16,
            bottom: 16,
            maxWidth: 680,
            margin: "0 auto",
            padding: 18,
            border: "1px solid rgba(120,140,170,.35)",
            borderRadius: 16,
            background: "#101827",
            color: "#f8fafc",
            boxShadow: "0 12px 40px rgba(0,0,0,.28)",
          }}
        >
          <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
            Help us improve MY MONEY FLOW
          </p>
          <p style={{ margin: "0 0 14px", fontSize: 14, lineHeight: 1.55 }}>
            With your permission, Google Analytics measures website visits and
            usage. You can reject analytics and still use all budgeting tools.
            Read our{" "}
            <a href="/privacy" style={{ color: "#93c5fd", textDecoration: "underline" }}>
              Privacy Policy
            </a>.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button type="button" onClick={() => choose("granted")}
              style={{ border: 0, borderRadius: 9, padding: "10px 15px", background: "#2563eb", color: "white", fontWeight: 700, cursor: "pointer" }}>
              Accept analytics
            </button>
            <button type="button" onClick={() => choose("denied")}
              style={{ border: "1px solid rgba(203,213,225,.55)", borderRadius: 9, padding: "10px 15px", background: "transparent", color: "white", fontWeight: 600, cursor: "pointer" }}>
              Reject analytics
            </button>
          </div>
        </section>
      )}

      {ready && choice !== null && (
        <button type="button" onClick={() => setChoice(null)}
          aria-label="Open analytics privacy choices"
          style={{ position: "fixed", zIndex: 999, left: 12, bottom: 12, border: "1px solid rgba(120,140,170,.5)", borderRadius: 999, padding: "7px 11px", background: "#101827", color: "#f8fafc", fontSize: 12, cursor: "pointer" }}>
          Privacy settings
        </button>
      )}
    </>
  );
}
