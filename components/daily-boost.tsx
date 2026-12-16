
"use client";

import { useEffect, useMemo, useState } from "react";

type Quote = { text: string; theme: string };

const quotes: Quote[] = [
  { text: "You do not have to solve your whole life today. Just take the next kind, useful step.", theme: "One step at a time" },
  { text: "A difficult season is not the whole story of your life.", theme: "For hard days" },
  { text: "Small progress still counts, especially when the road feels long.", theme: "Keep going gently" },
  { text: "Rest is not falling behind. You are allowed to pause and begin again.", theme: "When you feel tired" },
  { text: "Your worth is not measured by your bank balance, your productivity, or your worst day.", theme: "A reminder of your worth" },
  { text: "You can make a new plan without judging the person who made the old one.", theme: "Fresh starts" },
  { text: "A little clarity can make the next step feel less heavy.", theme: "Finding clarity" },
  { text: "You have made it through days you once thought would be too much.", theme: "Remember your strength" },
  { text: "Progress is allowed to be quiet. It does not need an audience.", theme: "Quiet progress" },
  { text: "You are allowed to ask for help. You were never meant to carry everything alone.", theme: "You are not alone" },
  { text: "A setback is information, not a final verdict.", theme: "After a setback" },
  { text: "Choose the next step you can manage, not the entire staircase.", theme: "Make it manageable" },
  { text: "There is courage in starting again with what you have.", theme: "Starting again" },
  { text: "You deserve patience from yourself, too.", theme: "Be kind to yourself" },
  { text: "A slower pace can still take you somewhere meaningful.", theme: "At your own pace" },
  { text: "You do not need a perfect plan to make a helpful change.", theme: "Let go of perfect" },
  { text: "Today can be a small beginning, even if yesterday was difficult.", theme: "A new day" },
  { text: "Protect your peace while you work toward your goals.", theme: "Protect your energy" },
  { text: "It is okay if all you did today was keep going.", theme: "For the exhausting days" },
  { text: "You can be proud of the effort no one else saw.", theme: "Recognize your effort" },
  { text: "One honest look at where you are is the beginning of a better plan.", theme: "Face it with kindness" },
  { text: "You are more than what went wrong, what you owe, or what you lack.", theme: "You are more" },
  { text: "Give yourself the same understanding you would offer someone you love.", theme: "Self-compassion" },
  { text: "A tiny action repeated can become a powerful change.", theme: "Build a rhythm" },
  { text: "You can change direction without calling your past a failure.", theme: "Change is allowed" },
  { text: "Not every problem needs an answer this minute. Breathe, then choose.", theme: "Pause and breathe" },
  { text: "Your future is not cancelled by a hard chapter.", theme: "Hope for tomorrow" },
  { text: "Celebrate the practical wins: a plan made, a bill checked, a boundary kept.", theme: "Notice the wins" },
  { text: "You do not have to compare your chapter one with someone else's chapter twenty.", theme: "Your own journey" },
  { text: "There is room to begin again, and room for things to get better.", theme: "Keep a little hope" },
];

const FAVORITE_KEY = "br-daily-boost-favorite-v1";

export default function DailyBoost() {
  const [favorite, setFavorite] = useState(false);
  const [copied, setCopied] = useState(false);

  const quote = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const day = Math.floor(
      (now.getTime() - start.getTime()) / 86400000
    );

    return quotes[((now.getFullYear() * 367) + day) % quotes.length];
  }, []);

  useEffect(() => {
    try {
      setFavorite(localStorage.getItem(FAVORITE_KEY) === quote.text);
    } catch {
      /* Storage is optional. */
    }
  }, [quote.text]);

  const toggleFavorite = () => {
    const next = !favorite;
    setFavorite(next);

    try {
      if (next) {
        localStorage.setItem(FAVORITE_KEY, quote.text);
      } else {
        localStorage.removeItem(FAVORITE_KEY);
      }
    } catch {
      /* The quote remains available even when storage is disabled. */
    }
  };

  const shareQuote = async () => {
    const text = `“${quote.text}” — Daily encouragement from MY MONEY FLOW`;

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ text });
      } else if (
        typeof navigator !== "undefined" &&
        navigator.clipboard?.writeText
      ) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      /* Sharing may be cancelled by the visitor. */
    }
  };

  return (
    <section
      className="panel daily-boost"
      id="daily-boost"
      aria-labelledby="daily-boost-title"
    >
      <div className="daily-boost-top">
        <span className="eyebrow">A moment for you</span>
        <span className="daily-tag">Daily encouragement</span>
      </div>

      <h2 id="daily-boost-title">
        A little breathing room for your mind.
      </h2>

      <blockquote>“{quote.text}”</blockquote>

      <p className="daily-theme">
        {quote.theme} · A fresh thought each day
      </p>

      <div className="daily-actions">
        <button
          className="text-button"
          type="button"
          onClick={toggleFavorite}
          aria-pressed={favorite}
        >
          {favorite ? "♥ Saved for today" : "♡ Save today's thought"}
        </button>

        <button
          className="text-button"
          type="button"
          onClick={shareQuote}
        >
          {copied ? "Copied" : "Share thought ↗"}
        </button>
      </div>

      <p className="notice">
        If today feels heavy, take what helps and leave the rest.
        You deserve support beyond a quote, too.
      </p>
    </section>
  );
}
