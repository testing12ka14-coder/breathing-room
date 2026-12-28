
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "./supabase";
import { useAuth } from "./auth-provider";
import FinancialToolkit, { sanitizeToolkitBackup } from "./financial-toolkit";
import AllToolsPanel from "./all-tools-panel";
import DailyBoost from "./daily-boost";
import MoneyFaq from "./money-faq";
import AdSlot from "./ad-slot";
import { trackFirstUseEvent } from "@/lib/analytics-events.mjs";
import { calculateMoneyFlowScore } from "@/lib/money-flow-score.mjs";
import { CONTACT_EMAIL } from "@/lib/contact";
import {
  LOCALES,
  currencyForLocale,
  currencySymbol,
  formatCurrency,
  getCurrencyOptions,
  isSupportedCurrency,
} from "@/lib/currency";

const fields = [
  ["Housing / rent", "housing"],
  ["Utilities", "utilities"],
  ["Groceries", "groceries"],
  ["Car, gas & transit", "transport"],
  ["Health insurance & medical", "health"],
  ["Debt minimums", "debt"],
  ["Phone & internet", "phone"],
  ["Childcare & family", "family"],
  ["Subscriptions & fun", "fun"],
  ["Other expenses", "other"],
] as const;

type BudgetKey =
  | "income"
  | "savings"
  | "emergencyFund"
  | (typeof fields)[number][1];

type Values = Record<BudgetKey, string>;

type HistoryItem = {
  label: string;
  date: string;
  left: number;
};

const initial: Values = {
  income: "",
  savings: "",
  emergencyFund: "",
  housing: "",
  utilities: "",
  groceries: "",
  transport: "",
  health: "",
  debt: "",
  phone: "",
  family: "",
  fun: "",
  other: "",
};

const budgetKeys: BudgetKey[] = [
  "income",
  "savings",
  "emergencyFund",
  ...fields.map(([, key]) => key),
];

function normalizeValues(input: unknown): Values {
  const source =
    input && typeof input === "object" && !Array.isArray(input)
      ? (input as Record<string, unknown>)
      : {};

  const result = { ...initial };

  for (const key of budgetKeys) {
    const value = source[key];

    if (
      (typeof value === "string" || typeof value === "number") &&
      String(value).trim() !== ""
    ) {
      const parsed = Number(value);

      if (Number.isFinite(parsed)) {
        result[key] = String(
          Math.min(999999999, Math.max(0, parsed))
        );
      }
    }
  }

  return result;
}

const safeNumber = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(999_999_999, Math.max(0, parsed)) : 0;
};

export default function BudgetApp() {
  const [v, setV] = useState<Values>(initial);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [toast, setToast] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [saveBusy, setSaveBusy] = useState(false);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [currency, setCurrency] = useState("USD");
  const [locale, setLocale] = useState("en-US");
  const [settingsReady, setSettingsReady] = useState(false);

  const { session, ready } = useAuth();

  useEffect(() => {
    if (!ready) return;

    const userId = session?.user.id ?? null;
    const budgetKey = userId ? `br-budget:${userId}` : "br-budget";
    const historyKey = userId ? `br-history:${userId}` : "br-history";

    setV(initial);
    setHistory([]);

    try {
      const raw = localStorage.getItem(budgetKey);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        setV(normalizeValues(parsed));
        if (parsed && typeof parsed === "object") {
          const saved = parsed as Record<string, unknown>;
          if (typeof saved.currency === "string" && isSupportedCurrency(saved.currency)) setCurrency(saved.currency);
          else setCurrency("USD");
          if (typeof saved.locale === "string" && LOCALES.some(([code]) => code === saved.locale)) setLocale(saved.locale);
        }
      } else if (!userId && typeof navigator !== "undefined") {
        const browserLocale = navigator.language || "en-US";
        setCurrency(currencyForLocale(browserLocale));
        if (LOCALES.some(([code]) => code === browserLocale)) setLocale(browserLocale);
      }

      const savedCurrency = localStorage.getItem("br-currency");
      const savedLocale = localStorage.getItem("br-locale");
      if (savedCurrency && isSupportedCurrency(savedCurrency)) setCurrency(savedCurrency);
      if (savedLocale && LOCALES.some(([code]) => code === savedLocale)) setLocale(savedLocale);

      const rawHistory = localStorage.getItem(historyKey);
      if (rawHistory) {
        const parsed: unknown = JSON.parse(rawHistory);
        if (Array.isArray(parsed)) {
          setHistory(parsed.filter((item): item is HistoryItem =>
            !!item && typeof item.label === "string" &&
            typeof item.date === "string" && Number.isFinite(item.left)
          ).slice(0, 8));
        }
      }
    } catch {
      setToast("We couldn't read saved browser data. You can still start a new budget.");
    } finally {
      setSettingsReady(true);
    }
  }, [ready, session?.user.id]);

  useEffect(() => {
    if (!settingsReady) return;

    try {
      localStorage.setItem("br-currency", currency);
      localStorage.setItem("br-locale", locale);
    } catch {
      setToast(
        "Your browser could not save display preferences. Your budget is still usable."
      );
    }
  }, [currency, locale, settingsReady]);

  const money = (n: number) =>
    formatCurrency(n, currency, locale);

  const symbol = currencySymbol(currency, locale);

  const changeCurrency = (next: string) => {
    if (next === currency) return;

    const accepted = window.confirm(
      "Changing currency changes the currency label and formatting only. It does NOT convert your existing budget, goals, bills, debts, spending or subscriptions. Convert or update your amounts yourself before relying on the new currency. Continue?"
    );

    if (accepted) {
      setCurrency(next);
      setToast(
        `Currency display changed to ${next}. Existing numbers were not converted.`
      );
    }
  };

  const nums = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(v).map(([key, value]) => [
          key,
          safeNumber(value),
        ])
      ) as Record<BudgetKey, number>,
    [v]
  );

  const total = fields.reduce(
    (sum, [, key]) => sum + nums[key],
    0
  );

  const left = nums.income - total - nums.savings;

  const essentials =
    nums.housing +
    nums.utilities +
    nums.groceries +
    nums.transport +
    nums.health;

  const expenseWidth =
    nums.income > 0
      ? Math.min(100, (total / nums.income) * 100)
      : 0;

  const savingsWidth =
    nums.income > 0
      ? Math.min(
          100 - expenseWidth,
          (nums.savings / nums.income) * 100
        )
      : 0;

  const remainingWidth = Math.max(
    0,
    100 - expenseWidth - savingsWidth
  );

  const savingsRate =
    nums.income > 0 ? nums.savings / nums.income : 0;

  const monthlyCushion =
    essentials > 0 ? nums.emergencyFund / essentials : 0;

  // Overspending caps the score below 40 (see lib/money-flow-score.mjs):
  // a plan that spends more than the income must not read as stable
  // just because the savings rate and cushion look good on paper.
  const {
    cashFlowPoints,
    savingsPoints,
    cushionPoints,
    overspending,
    score: moneyFlowScore,
  } = calculateMoneyFlowScore({
    income: nums.income,
    left,
    savingsRate,
    monthlyCushion,
  });

  const scoreReady = nums.income > 0 && essentials > 0;

  const scoreLabel = overspending
    ? "Spending above income"
    : moneyFlowScore >= 80
      ? "Strong foundation"
      : moneyFlowScore >= 60
        ? "Building stability"
        : moneyFlowScore >= 40
          ? "Room to improve"
          : "Start with the basics";

  const set = (key: BudgetKey, value: string) =>
    setV((old) => ({ ...old, [key]: value }));

  useEffect(() => {
    if (!ready || !session || !supabase) return;

    const client = supabase;
    const userId = session.user.id;
    let active = true;

    const loadCloudBudget = async () => {
      setCloudLoading(true);

      const { data, error } = await client
        .from("budgets")
        .select("data")
        .eq("user_id", userId)
        .eq("name", "My monthly budget")
        .maybeSingle();

      if (!active) return;

      if (error) {
        setToast(
          "You're signed in, but cloud sync isn't ready. Your device copy is still available."
        );
      } else if (
        data?.data &&
        typeof data.data === "object" &&
        !Array.isArray(data.data)
      ) {
        const cloudData = data.data as Record<string, unknown>;
        const restored = normalizeValues(cloudData);

        setV(restored);

        if (
          typeof cloudData.currency === "string" &&
          isSupportedCurrency(cloudData.currency)
        ) {
          setCurrency(cloudData.currency);
        }

        if (
          typeof cloudData.locale === "string" &&
          LOCALES.some(([code]) => code === cloudData.locale)
        ) {
          setLocale(cloudData.locale);
        }

        try {
          localStorage.setItem(
            `br-budget:${userId}`,
            JSON.stringify({
              ...restored,
              currency: cloudData.currency ?? currency,
              locale: cloudData.locale ?? locale,
            })
          );
        } catch {
          // Browser storage may be unavailable.
        }

        setToast("Your saved budget has been loaded.");
      }

      setCloudLoading(false);
    };

    void loadCloudBudget();

    return () => {
      active = false;
    };
  }, [ready, session?.user.id]);

  const save = useCallback(async () => {
    if (saveBusy) return;

    setSaveBusy(true);

    const nextItem: HistoryItem = {
      label: "Monthly budget saved",
      date: new Date().toLocaleDateString(locale),
      left,
    };

    const nextHistory = [nextItem, ...history].slice(0, 8);
    let localSaved = false;

    try {
      const budgetToSave = { ...v, currency, locale };

      localStorage.setItem(
        session?.user.id ? `br-budget:${session.user.id}` : "br-budget",
        JSON.stringify(budgetToSave)
      );

      localStorage.setItem(
        session?.user.id ? `br-history:${session.user.id}` : "br-history",
        JSON.stringify(nextHistory)
      );

      localSaved = true;
      trackFirstUseEvent("budget_saved");
      setHistory(nextHistory);
    } catch {
      setToast(
        "Browser storage is unavailable. Check your browser privacy settings and try again."
      );
    }

    try {
      if (session && supabase) {
        const { error } = await supabase
          .from("budgets")
          .upsert(
            {
              user_id: session.user.id,
              name: "My monthly budget",
              data: { ...v, currency, locale },
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,name" }
          );

        setToast(
          error
            ? localSaved
              ? "Saved on this device. Cloud sync failed; check your account database setup."
              : "Could not save. Please try again."
            : "Your budget is saved to your account."
        );
      } else if (localSaved) {
        setToast(
          "Budget saved on this device. Sign in to sync it across devices."
        );
      }
    } catch {
      setToast(
        localSaved
          ? "Saved on this device. Cloud sync is temporarily unavailable."
          : "Could not save. Please try again."
      );
    } finally {
      setSaveBusy(false);
    }
  }, [history, left, saveBusy, session, v, currency, locale]);

  const downloadFullBackup = () => {
    try {
      const keys = [
        "br-toolkit-v1",
        "br-daily-boost-favorite-v1",
      ];

      const data: Record<string, string | null> = {
        "br-budget": JSON.stringify({ ...v, currency, locale }),
        "br-history": JSON.stringify(history),
        "br-currency": currency,
        "br-locale": locale,
      };

      for (const key of keys) {
        const storageKey =
          key === "br-toolkit-v1" && session?.user.id
            ? `br-toolkit-v1:${session.user.id}`
            : key;
        data[key] = localStorage.getItem(storageKey);
      }

      const blob = new Blob(
        [
          JSON.stringify(
            {
              app: "MY MONEY FLOW",
              version: 1,
              exportedAt: new Date().toISOString(),
              data,
            },
            null,
            2
          ),
        ],
        { type: "application/json" }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `my-money-flow-full-backup-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;

      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setToast(
        "Your full browser-data backup has been downloaded. Keep it private."
      );
    } catch {
      setToast(
        "We couldn't create a full backup. Check browser storage permissions and try again."
      );
    }
  };

  const restoreFullBackup = async (file?: File) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setToast("This backup is larger than 10 MB. Choose a smaller MY MONEY FLOW backup.");
      return;
    }

    let previousLocal: Record<string, string | null> = {};
    let localWritten = false;
    let previousCloudBudget: Record<string, unknown> | null = null;
    let cloudBudgetWritten = false;

    try {
      const parsed = JSON.parse(await file.text()) as {
        app?: unknown;
        version?: unknown;
        data?: unknown;
      };

      if (
        (parsed.app !== "MY MONEY FLOW" &&
          parsed.app !== "Breathing Room") ||
        parsed.version !== 1 ||
        !parsed.data ||
        typeof parsed.data !== "object" ||
        Array.isArray(parsed.data)
      ) {
        throw new Error("Invalid backup");
      }

      const data = parsed.data as Record<string, unknown>;
      const rawBudget = data["br-budget"];
      const rawHistory = data["br-history"];
      const rawToolkit = data["br-toolkit-v1"];

      if (typeof rawBudget !== "string" || typeof rawHistory !== "string") {
        throw new Error("Backup is missing budget data");
      }

      const parsedBudget: unknown = JSON.parse(rawBudget);
      if (!parsedBudget || typeof parsedBudget !== "object" || Array.isArray(parsedBudget)) {
        throw new Error("Invalid budget data");
      }

      const budgetSource = parsedBudget as Record<string, unknown>;
      const restoredCurrency =
        typeof budgetSource.currency === "string" && isSupportedCurrency(budgetSource.currency)
          ? budgetSource.currency
          : typeof data["br-currency"] === "string" && isSupportedCurrency(data["br-currency"])
            ? data["br-currency"]
            : "USD";
      const restoredLocale =
        typeof budgetSource.locale === "string" && LOCALES.some(([code]) => code === budgetSource.locale)
          ? budgetSource.locale
          : typeof data["br-locale"] === "string" && LOCALES.some(([code]) => code === data["br-locale"])
            ? data["br-locale"]
            : "en-US";
      const restoredBudget = {
        ...normalizeValues(budgetSource),
        currency: restoredCurrency,
        locale: restoredLocale,
      };

      const parsedHistory: unknown = JSON.parse(rawHistory);
      if (!Array.isArray(parsedHistory)) throw new Error("Invalid history data");
      const restoredHistory = parsedHistory
        .filter((item): item is HistoryItem =>
          !!item &&
          typeof item === "object" &&
          !Array.isArray(item) &&
          typeof item.label === "string" &&
          item.label.trim().length > 0 &&
          item.label.length <= 80 &&
          typeof item.date === "string" &&
          item.date.length <= 40 &&
          typeof item.left === "number" &&
          Number.isFinite(item.left) &&
          item.left >= -999999999 &&
          item.left <= 999999999
        )
        .slice(0, 8);

      let restoredToolkit: Record<string, unknown> = {
        goals: [],
        bills: [],
        debts: [],
        transactions: [],
        subscriptions: [],
      };
      if (typeof rawToolkit === "string") {
        const parsedToolkit: unknown = JSON.parse(rawToolkit);
        if (!parsedToolkit || typeof parsedToolkit !== "object" || Array.isArray(parsedToolkit)) {
          throw new Error("Invalid toolkit data");
        }
        const toolkit = parsedToolkit as Record<string, unknown>;
        for (const key of ["goals", "bills", "debts", "transactions", "subscriptions"]) {
          if (toolkit[key] !== undefined && !Array.isArray(toolkit[key])) {
            throw new Error("Invalid toolkit list");
          }
          const list = (toolkit[key] as unknown[] | undefined) ?? [];
          if (list.length > 1000) throw new Error("Toolkit backup too large");
          restoredToolkit[key] = list;
        }
      } else if (rawToolkit !== null && rawToolkit !== undefined) {
        throw new Error("Invalid toolkit data");
      }
      // Validate every restored toolkit record before writing it to local storage
      // or Supabase; malformed entries are discarded using the same rules as
      // normal toolkit backup restore.
      restoredToolkit = sanitizeToolkitBackup(restoredToolkit);

      const allowed = [
        "br-budget",
        "br-history",
        "br-toolkit-v1",
        "br-daily-boost-favorite-v1",
        "br-currency",
        "br-locale",
      ];
      const userId = session?.user.id ?? null;
      const storageTargets: Record<string, string> = {
        "br-budget": userId ? `br-budget:${userId}` : "br-budget",
        "br-history": userId ? `br-history:${userId}` : "br-history",
        "br-toolkit-v1": userId ? `br-toolkit-v1:${userId}` : "br-toolkit-v1",
        "br-daily-boost-favorite-v1": "br-daily-boost-favorite-v1",
        "br-currency": "br-currency",
        "br-locale": "br-locale",
      };

      if (
        !window.confirm(
          "Restore this backup? It will replace the current MY MONEY FLOW data saved in this browser and, when signed in, your account's cloud budget and toolkit. Download a backup of your current data first if you may need it."
        )
      ) {
        return;
      }

      previousLocal = Object.fromEntries(
        allowed.map((key) => [storageTargets[key], localStorage.getItem(storageTargets[key])])
      );

      const localValues: Record<string, string | null> = {
        "br-budget": JSON.stringify(restoredBudget),
        "br-history": JSON.stringify(restoredHistory),
        "br-toolkit-v1": JSON.stringify(restoredToolkit),
        "br-daily-boost-favorite-v1":
          typeof data["br-daily-boost-favorite-v1"] === "string" &&
          data["br-daily-boost-favorite-v1"].length <= 300
            ? data["br-daily-boost-favorite-v1"]
            : null,
        "br-currency": restoredCurrency,
        "br-locale": restoredLocale,
      };

      localWritten = true;
      try {
        for (const key of allowed) {
          const target = storageTargets[key];
          const value = localValues[key];
          if (typeof value === "string") localStorage.setItem(target, value);
          else localStorage.removeItem(target);
        }
      } catch (storageError) {
        throw storageError;
      }

      if (userId && supabase) {
        const client = supabase;
        const { data: previousRow, error: readError } = await client
          .from("budgets")
          .select("data")
          .eq("user_id", userId)
          .eq("name", "My monthly budget")
          .maybeSingle();

        if (readError) throw readError;
        previousCloudBudget =
          previousRow?.data && typeof previousRow.data === "object" && !Array.isArray(previousRow.data)
            ? previousRow.data as Record<string, unknown>
            : null;

        const { error: budgetError } = await client
          .from("budgets")
          .upsert(
            {
              user_id: userId,
              name: "My monthly budget",
              data: restoredBudget,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,name" }
          );

        if (budgetError) throw budgetError;
        cloudBudgetWritten = true;

        const { error: toolkitError } = await client
          .from("financial_toolkits")
          .upsert(
            {
              user_id: userId,
              data: restoredToolkit,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id" }
          );

        if (toolkitError) {
          const rollbackData = previousCloudBudget ?? {
            ...initial,
            currency: restoredCurrency,
            locale: restoredLocale,
          };
          const { error: rollbackError } = await client
            .from("budgets")
            .upsert(
              {
                user_id: userId,
                name: "My monthly budget",
                data: rollbackData,
                updated_at: new Date().toISOString(),
              },
              { onConflict: "user_id,name" }
            );
          cloudBudgetWritten = !!rollbackError;
          throw toolkitError;
        }
      }

      setToast("Backup restored to this device and your account. Reloading…");
      window.location.reload();
    } catch {
      if (cloudBudgetWritten && session?.user.id && supabase) {
        try {
          // If no budget row existed before restore, put the account back
          // into a valid empty state. The client intentionally has no DELETE
          // permission, so rollback does not remove the newly created row.
          const rollbackData = previousCloudBudget ?? {
            ...initial,
            currency,
            locale,
          };

          const { error: rollbackError } = await supabase
            .from("budgets")
            .upsert(
              {
                user_id: session.user.id,
                name: "My monthly budget",
                data: rollbackData,
                updated_at: new Date().toISOString(),
              },
              { onConflict: "user_id,name" }
            );

          if (rollbackError) {
            // Best-effort rollback; the error notice below asks the user
            // to verify cloud data before retrying.
          }
        } catch {
          // Best-effort cloud rollback.
        }
      }

      if (localWritten) {
        for (const [key, value] of Object.entries(previousLocal)) {
          try {
            if (typeof value === "string") localStorage.setItem(key, value);
            else localStorage.removeItem(key);
          } catch {
            // Best-effort local rollback.
          }
        }
      }

      setToast(
        "We couldn't restore that backup completely. Your previous browser data was restored where possible; check your cloud account before retrying."
      );
    }
  };

  const downloadCsv = () => {
    const fractionDigits = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
    }).resolvedOptions().maximumFractionDigits;

    const csvNumber = (n: number) =>
      (Number.isFinite(n) ? n : 0).toFixed(fractionDigits);

    const rows = [
      ["MY MONEY FLOW — Monthly Budget"],
      ["Exported", new Date().toLocaleString(locale)],
      [],
      ["Category", `Monthly amount (${currency})`],
      ["Take-home income", csvNumber(nums.income)],
      ["Savings contribution", csvNumber(nums.savings)],
      [
        "Current emergency savings balance",
        csvNumber(nums.emergencyFund),
      ],
      ...fields.map(([label, key]) => [
        label,
        csvNumber(nums[key]),
      ]),
      [],
      ["Total expenses", csvNumber(total)],
      ["Left after expenses and savings", csvNumber(left)],
      ["Essential expenses estimate", csvNumber(essentials)],
      ["Suggested 3-month cushion", csvNumber(essentials * 3)],
    ];

    const csv = rows
      .map((row) =>
        row
          .map((cell) => {
            const raw = String(cell ?? "");
            const value = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
            return `"${value.replace(/"/g, '""')}"`;
          })
          .join(",")
      )
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `my-money-flow-budget-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setToast("Your budget CSV has been downloaded.");
  };

  const signIn = async (mode: "in" | "up") => {
    if (!supabase) {
      setToast(
        "Account features aren't configured yet. You can use and save your budget on this device."
      );
      return;
    }

    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setToast("Enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setToast("Use a password with at least 8 characters.");
      return;
    }

    setAuthBusy(true);

    try {
      const result =
        mode === "in"
          ? await supabase.auth.signInWithPassword({
              email: email.trim(),
              password,
            })
          : await supabase.auth.signUp({
              email: email.trim(),
              password,
              options: {
                emailRedirectTo: window.location.origin,
              },
            });

      if (result.error) {
        setToast(mode === "in" ? "Sign-in failed. Check your email and password, or use Forgot password." : "We couldn't create the account. The email may already be registered — try signing in or Forgot password.");
      } else {
        setToast(
          mode === "up"
            ? "Account created. Check your email if confirmation is enabled."
            : "Signed in successfully."
        );

        setAuthOpen(false);
        setPassword("");
      }
    } catch {
      setToast(
        "We couldn't complete sign-in. Check your connection and try again."
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const resetPassword = async () => {
    if (!supabase) {
      setToast("Account features aren't configured yet.");
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setToast("Enter your account email above, then choose Forgot password.");
      return;
    }
    setAuthBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: window.location.origin,
      });
      setToast(
        error
          ? "We couldn't send a reset email. Check the address and try again."
          : "If an account exists for that email, a password reset link is on its way."
      );
    } catch {
      setToast("We couldn't send a reset email. Please try again.");
    } finally {
      setAuthBusy(false);
    }
  };

  const signInWithGoogle = async () => {
    if (!supabase) {
      setToast(
        "Google sign-in isn't configured yet. You can still use the planner without an account."
      );
      return;
    }

    setAuthBusy(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
        },
      });

      if (error) setToast("Google sign-in couldn't start. Please try again.");
    } catch {
      setToast(
        "Google sign-in couldn't start. Please try again."
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const signOut = async () => {
    if (!supabase) return;

    const { error } = await supabase.auth.signOut();

    if (error) {
      setToast("Couldn't sign out. Please try again.");
    } else {
      setToast("You are signed out.");
      setAuthOpen(true);
    }
  };

  const clearAccountDeviceData = (userId: string) => {
    try {
      localStorage.removeItem(`br-budget:${userId}`);
      localStorage.removeItem(`br-history:${userId}`);
      localStorage.removeItem(`br-toolkit-v1:${userId}`);
    } catch {
      // Browser storage may be unavailable; cloud deletion still counts.
    }
    setV(initial);
    setHistory([]);
    setDeleteConfirm("");
  };

  const deleteAccount = async () => {
    if (!supabase || !session || deleteBusy) return;
    if (deleteConfirm.trim() !== "DELETE") return;

    const userId = session.user.id;
    setDeleteBusy(true);

    try {
      // Preferred path: the delete_own_account() database function
      // (supabase/schema.sql) removes the sign-in itself; budget and
      // toolkit rows follow via ON DELETE CASCADE. No service-role
      // key is ever exposed to the browser.
      const { error: rpcError } = await supabase.rpc(
        "delete_own_account"
      );

      if (!rpcError) {
        clearAccountDeviceData(userId);
        await supabase.auth
          .signOut({ scope: "local" })
          .catch(() => undefined);
        setAuthOpen(false);
        setToast(
          "Your account and cloud data have been deleted."
        );
        return;
      }

      // Fallback (database function not installed yet): erase the
      // cloud rows this account owns, clear this device, and sign
      // out. The sign-in itself then still needs a manual removal,
      // so say that plainly instead of claiming full deletion.
      const budgetDelete = await supabase
        .from("budgets")
        .delete()
        .eq("user_id", userId);
      const toolkitDelete = await supabase
        .from("financial_toolkits")
        .delete()
        .eq("user_id", userId);

      if (!budgetDelete.error && !toolkitDelete.error) {
        clearAccountDeviceData(userId);
        await supabase.auth.signOut().catch(() => undefined);
        setAuthOpen(false);
        setToast(
          `Your cloud budget and toolkit data have been deleted and you are signed out. Automatic removal of the sign-in itself is not available yet; email ${CONTACT_EMAIL} from your account address to finish deleting the login.`
        );
        return;
      }

      setToast(
        `We couldn't delete your account data automatically. Nothing was signed out. Please email ${CONTACT_EMAIL} from your account address and we will delete it for you.`
      );
    } catch {
      setToast(
        `We couldn't delete your account data automatically. Please email ${CONTACT_EMAIL} from your account address and we will delete it for you.`
      );
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <div className="workspace-layout">
      <aside className="app-sidebar" aria-label="Workspace navigation">
        <a className="sidebar-brand" href="#top" aria-label="MY MONEY FLOW dashboard home">
          <img src="https://mymoneyflowblog.wordpress.com/wp-content/uploads/2026/12/my-money-flow-logo-lockup.jpg" alt="MY MONEY FLOW — Plan, Save, Grow" style={{ display: "block", width: "100%", maxWidth: 210, height: "auto", borderRadius: 8 }} />
        </a>

        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Workspace">
          <a className="sidebar-link active" href="#top"><span aria-hidden="true">⌂</span> Dashboard</a>
          <a className="sidebar-link" href="#planner"><span aria-hidden="true">▤</span> Planner</a>
          <a className="sidebar-link" href="#all-tools"><span aria-hidden="true">▦</span> Tools</a>
          <a className="sidebar-link" href="#daily-boost"><span aria-hidden="true">✦</span> Daily Boost</a>
          <a className="sidebar-link" href="#help"><span aria-hidden="true">♡</span> Free Help</a>
          <a className="sidebar-link" href="/blog"><span aria-hidden="true">✎</span> Money Guides</a>
        </nav>

        <div className="sidebar-section-label sidebar-tools-label">QUICK ACCESS · ALL TOOLS</div>
        <nav className="sidebar-tools-nav" aria-label="All financial tools">
          <a className="sidebar-link" href="#planner"><span aria-hidden="true">▤</span> Monthly budget planner</a>
          <a className="sidebar-link" href="#financial-toolkit-spending"><span aria-hidden="true">↗</span> Daily expense tracker</a>
          <a className="sidebar-link" href="#mff-tool-fifty-twenty"><span aria-hidden="true">◫</span> 50 / 30 / 20 calculator</a>
          <a className="sidebar-link" href="#financial-toolkit-goals"><span aria-hidden="true">◎</span> Savings goals</a>
          <a className="sidebar-link" href="#mff-tool-emergency-fund"><span aria-hidden="true">＋</span> Emergency fund calculator</a>
          <a className="sidebar-link" href="#financial-toolkit-debts"><span aria-hidden="true">↘</span> Debt payoff planner</a>
          <a className="sidebar-link" href="#financial-toolkit-bills"><span aria-hidden="true">▣</span> Bill calendar & reminders</a>
          <a className="sidebar-link" href="#financial-toolkit-subscriptions"><span aria-hidden="true">⟳</span> Subscription tracker</a>
          <a className="sidebar-link" href="#mff-tool-net-worth"><span aria-hidden="true">◇</span> Net worth tracker</a>
          <a className="sidebar-link" href="#financial-toolkit-spending"><span aria-hidden="true">▥</span> Reports & spending insights</a>
          <a className="sidebar-link" href="#planner"><span aria-hidden="true">⌂</span> Family & couple budget</a>
          <a className="sidebar-link" href="#mff-tool-yearly-overview"><span aria-hidden="true">▦</span> Yearly money overview</a>
          <a className="sidebar-link" href="#mff-tool-income-tracker"><span aria-hidden="true">↗</span> Income & salary tracker</a>
          <a className="sidebar-link" href="#mff-tool-goal-forecast"><span aria-hidden="true">✦</span> Savings goal forecast</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-section-label">YOUR ACCOUNT</div>
          {session ? (
            <>
              <div className="sidebar-account-state">
                <span className="sidebar-online-dot" />
                <span>Account connected</span>
              </div>
              <button className="sidebar-signin" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <button className="sidebar-signin" onClick={() => setAuthOpen(true)}>
              Sign in / Create account <span aria-hidden="true">↗</span>
            </button>
          )}
          <p className="sidebar-private-note">Your money data stays private to your device and account.</p>
        </div>
      </aside>
      <div className="app-main">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-heading">
            <span className="topbar-kicker">MY MONEY FLOW · FINANCIAL COMMAND CENTER</span>
            <h2>Dashboard</h2>
            <p>Your money, goals and progress at a glance.</p>
          </div>
          <div className="topbar-actions">
            <span className="topbar-date">Your personal dashboard</span>
            {!ready && supabase ? (
              <span className="pill">Loading account…</span>
            ) : session ? (
              <>
                <span className="topbar-account"><i /> Account synced</span>
                <button className="btn ghost" onClick={signOut}>Sign out</button>
              </>
            ) : supabase ? (
              <button className="btn" onClick={() => setAuthOpen(true)}>Sign in</button>
            ) : (
              <span className="topbar-account"><i /> Private workspace</span>
            )}
          </div>
        </div>
      </header>

      <main className="shell" id="top">
        <section className="dashboard-welcome" aria-label="Dashboard introduction">
          <div className="dashboard-welcome-copy">
            <span className="dashboard-eyebrow">MY MONEY FLOW / OVERVIEW</span>
            <h1>Free Monthly Budget Planner</h1>
            <p>Plan your income, organize monthly expenses, track savings, and see your available balance in one place.</p>
          </div>
          <div className="dashboard-welcome-actions">
            <a className="dashboard-primary-action" href="#planner">Edit monthly plan <span aria-hidden="true">↗</span></a>
            <span className="dashboard-privacy"><i /> Private financial workspace</span>
          </div>
        </section>

        <section className="dashboard-kpi-grid" aria-label="Monthly financial summary">
          <article className="dashboard-kpi dashboard-kpi-featured">
            <div className="dashboard-kpi-top"><span>AVAILABLE AFTER PLAN</span><span className="dashboard-kpi-icon">↗</span></div>
            <strong>{money(left)}</strong>
            <p>{left >= 0 ? "Your remaining monthly balance" : "Your planned outflow is above income"}</p>
            <div className="dashboard-kpi-foot"><span className={left >= 0 ? "dashboard-status-positive" : "dashboard-status-negative"}>{left >= 0 ? "Within available income" : "Review your plan"}</span></div>
          </article>
          <article className="dashboard-kpi">
            <div className="dashboard-kpi-top"><span>MONTHLY INCOME</span><span className="dashboard-kpi-icon income-icon">↓</span></div>
            <strong>{money(nums.income)}</strong>
            <p>Take-home income entered</p>
            <div className="dashboard-kpi-foot"><span>Income</span><b>100%</b></div>
          </article>
          <article className="dashboard-kpi">
            <div className="dashboard-kpi-top"><span>PLANNED EXPENSES</span><span className="dashboard-kpi-icon expense-icon">↗</span></div>
            <strong>{money(total)}</strong>
            <p>Across your expense categories</p>
            <div className="dashboard-kpi-foot"><span>Share of income</span><b>{(nums.income > 0 ? (total / nums.income) * 100 : 0).toFixed(1)}%</b></div>
          </article>
          <article className="dashboard-kpi">
            <div className="dashboard-kpi-top"><span>MONTHLY SAVINGS</span><span className="dashboard-kpi-icon savings-icon">✦</span></div>
            <strong>{money(nums.savings)}</strong>
            <p>Amount set aside each month</p>
            <div className="dashboard-kpi-foot"><span>Savings rate</span><b>{(savingsRate * 100).toFixed(1)}%</b></div>
          </article>
        </section>

        <section className="dashboard-main-grid" aria-label="Cash flow and financial health">
          <article className="dashboard-card dashboard-cashflow-card">
            <div className="dashboard-card-heading">
              <div><span className="dashboard-eyebrow">MONTHLY BREAKDOWN</span><h2>Cash flow overview</h2><p>How your planned income is allocated.</p></div>
              <a href="#planner">Manage plan <span aria-hidden="true">↗</span></a>
            </div>
            <div className="dashboard-balance-line">
              <div><span>Available balance</span><strong className={left >= 0 ? "dashboard-positive" : "dashboard-negative"}>{money(left)}</strong></div>
              <span className="dashboard-balance-caption">After expenses and savings</span>
            </div>
            <div className="dashboard-allocation-track" role="img" aria-label={`Expenses ${expenseWidth.toFixed(1)} percent, savings ${savingsWidth.toFixed(1)} percent, available ${remainingWidth.toFixed(1)} percent`}>
              <span className="allocation-expenses" style={{width:`${expenseWidth}%`}} />
              <span className="allocation-savings" style={{width:`${savingsWidth}%`}} />
              <span className="allocation-available" style={{width:`${remainingWidth}%`}} />
            </div>
            <div className="dashboard-allocation-legend">
              <div><i className="allocation-expenses" /><span>Expenses</span><strong>{money(total)}</strong><small>{(nums.income > 0 ? (total / nums.income) * 100 : 0).toFixed(1)}%</small></div>
              <div><i className="allocation-savings" /><span>Savings</span><strong>{money(nums.savings)}</strong><small>{(savingsRate * 100).toFixed(1)}%</small></div>
              <div><i className="allocation-available" /><span>Available</span><strong>{money(left)}</strong><small>{remainingWidth.toFixed(1)}%</small></div>
            </div>
            <div className="dashboard-card-footnote">Based on the figures currently saved in your monthly planner. No estimated or sample transactions.</div>
          </article>

          <article className="dashboard-card dashboard-health-card">
            <div className="dashboard-card-heading">
              <div><span className="dashboard-eyebrow">FINANCIAL WELLBEING</span><h2>Money Flow Score</h2><p>A snapshot of your current plan.</p></div>
            </div>
            <div className="dashboard-score-layout">
              <div className="dashboard-score-ring" style={{background:`conic-gradient(#168b70 0% ${scoreReady ? moneyFlowScore : 0}%, #e8edf3 ${scoreReady ? moneyFlowScore : 0}% 100%)`}}>
                <div><strong>{scoreReady ? moneyFlowScore : "—"}</strong><span>{scoreReady ? "out of 100" : "not ready"}</span></div>
              </div>
              <div className="dashboard-score-copy"><strong>{scoreReady ? scoreLabel : "Add your numbers"}</strong><p>{scoreReady ? "Your score reflects cash flow, savings rate and emergency fund coverage." : "Enter income and essential expenses to calculate your score."}</p></div>
            </div>
            <div className="dashboard-health-metrics">
              <div><span>Savings rate</span><strong>{(savingsRate * 100).toFixed(1)}%</strong></div>
              <div><span>Emergency cover</span><strong>{monthlyCushion.toFixed(1)} months</strong></div>
            </div>
          </article>
        </section>

        <section className="dashboard-lower-grid" aria-label="Spending and emergency fund details">
          <article className="dashboard-card dashboard-spending-card">
            <div className="dashboard-card-heading">
              <div><span className="dashboard-eyebrow">SPENDING ANALYSIS</span><h2>Where your money goes</h2><p>Expense categories from your monthly plan.</p></div>
              <strong className="dashboard-card-total">{money(total)}</strong>
            </div>
            <div className="dashboard-spending-list">
              {fields.filter(([, key]) => nums[key] > 0).sort((a,b) => nums[b[1]] - nums[a[1]]).map(([label,key]) => {
                const share = total > 0 ? (nums[key] / total) * 100 : 0;
                return <div className="dashboard-spending-row" key={key}>
                  <div><span>{label}</span><strong>{money(nums[key])}</strong></div>
                  <div className="dashboard-spending-track"><span style={{width:`${share}%`}} /></div>
                  <small>{share.toFixed(1)}% of expenses</small>
                </div>;
              })}
              {total === 0 && <p className="dashboard-empty-state">Add your monthly costs in the planner to see your spending breakdown here.</p>}
            </div>
          </article>

          <article className="dashboard-card dashboard-emergency-card">
            <div className="dashboard-card-heading">
              <div><span className="dashboard-eyebrow">SAFETY NET</span><h2>Emergency fund</h2><p>Your essential-expense coverage.</p></div>
              <span className="dashboard-shield-icon">⌂</span>
            </div>
            <div className="dashboard-emergency-value"><strong>{monthlyCushion.toFixed(1)}</strong><span>months covered</span></div>
            <div className="dashboard-emergency-track"><span style={{width:`${Math.min(100,(monthlyCushion/6)*100)}%`}} /></div>
            <div className="dashboard-emergency-scale"><span>0 months</span><span>3 months</span><span>6 months</span></div>
            <div className="dashboard-emergency-detail"><span>Emergency savings</span><strong>{money(nums.emergencyFund)}</strong></div>
            <div className="dashboard-emergency-detail"><span>Monthly essential costs</span><strong>{money(essentials)}</strong></div>
            <p className="dashboard-card-footnote">A common long-term target is three to six months of essential expenses.</p>
          </article>
        </section>

        <section className="panel" id="planner">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 10,
                  alignItems: "start",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <h2>Your monthly snapshot</h2>
                  <p className="sub">
                    Start with take-home income, then add your
                    monthly costs.
                  </p>
                </div>

                <div className="display-settings">
                  <label>
                    Currency
                    <select
                      aria-label="Display currency"
                      value={currency}
                      onChange={(e) =>
                        changeCurrency(e.target.value)
                      }
                    >
                      {getCurrencyOptions(locale).map(
                        ([code, name]) => (
                          <option key={code} value={code}>
                            {code} — {name}
                          </option>
                        )
                      )}
                    </select>
                  </label>

                  <label>
                    Number & date format
                    <select
                      aria-label="Number and date format"
                      value={locale}
                      onChange={(e) =>
                        setLocale(e.target.value)
                      }
                    >
                      {LOCALES.map(([code, name]) => (
                        <option key={code} value={code}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <p className="notice currency-note">
                Currency changes update labels and formatting
                only — they do not exchange or convert existing
                amounts. Your entries remain the same numbers.
              </p>

              <div className="formgrid">
                <div className="field">
                  <label htmlFor="income">
                    Monthly take-home income
                  </label>
                  <div className="money-input">
                    <span>{symbol}</span>
                    <input
                      id="income"
                      type="number"
                      min="0"
                      max="999999999"
                      step="0.001"
                      inputMode="decimal"
                      value={v.income}
                      onChange={(e) =>
                        set("income", e.target.value)
                      }
                      onBlur={() =>
                        set(
                          "income",
                          String(safeNumber(v.income))
                        )
                      }
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="savings">
                    Monthly savings contribution
                  </label>
                  <div className="money-input">
                    <span>{symbol}</span>
                    <input
                      id="savings"
                      type="number"
                      min="0"
                      max="999999999"
                      step="0.001"
                      inputMode="decimal"
                      value={v.savings}
                      onChange={(e) =>
                        set("savings", e.target.value)
                      }
                      onBlur={() =>
                        set(
                          "savings",
                          String(safeNumber(v.savings))
                        )
                      }
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="emergencyFund">
                    Current emergency savings balance
                  </label>
                  <div className="money-input">
                    <span>{symbol}</span>
                    <input
                      id="emergencyFund"
                      type="number"
                      min="0"
                      max="999999999"
                      step="0.001"
                      inputMode="decimal"
                      value={v.emergencyFund}
                      onChange={(e) =>
                        set("emergencyFund", e.target.value)
                      }
                      onBlur={() =>
                        set(
                          "emergencyFund",
                          String(safeNumber(v.emergencyFund))
                        )
                      }
                    />
                  </div>
                  <span className="notice">
                    Money set aside for unexpected essentials.
                  </span>
                </div>
              </div>
            </section>

        <div className="dashboard">
          <div className="maincol">
            

            <section className="panel">
              <h2>Where your money goes</h2>
              <p className="sub">
                Use monthly averages. Estimates are completely
                fine.
              </p>

              <div className="expense-list">
                {fields.map(([label, key]) => (
                  <div className="field" key={key}>
                    <label htmlFor={`expense-${key}`}>
                      {label}
                    </label>
                    <div className="money-input">
                      <span>{symbol}</span>
                      <input
                        id={`expense-${key}`}
                        type="number"
                        min="0"
                        max="999999999"
                        step="0.001"
                        inputMode="decimal"
                        value={v[key]}
                        onChange={(e) =>
                          set(key, e.target.value)
                        }
                        onBlur={() =>
                          set(
                            key,
                            String(safeNumber(v[key]))
                          )
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 20,
                  flexWrap: "wrap",
                }}
              >
                <div className="actionrow">
                  <button
                    className="btn"
                    disabled={saveBusy || cloudLoading}
                    onClick={() => void save()}
                  >
                    {saveBusy
                      ? "Saving…"
                      : cloudLoading
                        ? "Loading account…"
                        : "Save my budget"}
                  </button>

                  <button
                    className="btn secondary"
                    onClick={downloadCsv}
                  >
                    Download CSV
                  </button>

                  <button
                    className="btn ghost"
                    onClick={() => window.print()}
                  >
                    Save as PDF
                  </button>

                  <button
                    className="btn secondary"
                    onClick={downloadFullBackup}
                  >
                    Full data backup
                  </button>

                  <label className="btn ghost file-label">
                    Restore backup
                    <input
                      type="file"
                      accept="application/json,.json"
                      onChange={(e) => {
                        void restoreFullBackup(
                          e.target.files?.[0]
                        );
                        e.currentTarget.value = "";
                      }}
                    />
                  </label>
                </div>

                <span className="notice">
                  Save keeps a copy on this device. CSV downloads
                  your figures; Save as PDF opens your browser’s
                  print dialog. Full backup includes your budget,
                  history, toolkit, saved thought and display
                  preferences.
                </span>
              </div>

              <div
                className="toast"
                role="status"
                aria-live="polite"
              >
                {toast}
              </div>
            </section>

            <section className="panel">
              <h2>Where you stand</h2>
              <p className="sub">
                A quick view of your monthly cash flow.
              </p>

              <div className="summary">
                <div className="metric">
                  <span>Income</span>
                  <strong>{money(nums.income)}</strong>
                </div>
                <div className="metric">
                  <span>Expenses</span>
                  <strong>{money(total)}</strong>
                </div>
                <div className="metric">
                  <span>Left after savings</span>
                  <strong
                    className={
                      left >= 0 ? "positive" : "negative"
                    }
                  >
                    {money(left)}
                  </strong>
                </div>
              </div>

              <div
                className="bar"
                role="img"
                aria-label={`Expenses use ${expenseWidth.toFixed(0)} percent of income, savings use ${savingsWidth.toFixed(0)} percent, and ${remainingWidth.toFixed(0)} percent remains.`}
              >
                <span
                  style={{
                    width: `${expenseWidth}%`,
                    background: "#6d9b7d",
                  }}
                />
                <span
                  style={{
                    width: `${savingsWidth}%`,
                    background: "#f0c36d",
                  }}
                />
                <span
                  style={{
                    width: `${remainingWidth}%`,
                    background: "#edf1ee",
                  }}
                />
              </div>

              <div className="legend">
                <span>
                  <i
                    className="dot"
                    style={{ background: "#6d9b7d" }}
                  />{" "}
                  Expenses
                </span>
                <span>
                  <i
                    className="dot"
                    style={{ background: "#f0c36d" }}
                  />{" "}
                  Savings
                </span>
                <span>
                  <i
                    className="dot"
                    style={{ background: "#edf1ee" }}
                  />{" "}
                  Remaining
                </span>
              </div>

              <p className="notice" style={{ marginTop: 17 }}>
                {left >= 0
                  ? `You have ${money(left)} left after planned expenses and savings. Give that money a job, or keep it as flexibility.`
                  : `Your plan is ${money(Math.abs(left))} over income. Review flexible costs first, and avoid cutting essentials like food, housing, or needed care.`}
              </p>
            </section>

            <section className="panel score-panel">
              <div className="score-heading">
                <div>
                  <h2>Your Money Flow Score</h2>
                  <p className="sub">
                    A simple snapshot of monthly flexibility,
                    saving habits, and your emergency cushion.
                  </p>
                </div>
                <span className="pill">Out of 100</span>
              </div>

              {scoreReady ? (
                <>
                  <div className="score-main">
                    <div className="score-number">
                      <strong>{moneyFlowScore}</strong>
                      <span>/ 100</span>
                    </div>
                    <div>
                      <strong className="score-label">
                        {scoreLabel}
                      </strong>
                      <p className="notice">
                        This is a planning guide, not a credit
                        score or a measure of your worth. It
                        improves as your financial buffer and
                        monthly flexibility improve.
                      </p>
                    </div>
                  </div>

                  <div
                    className="score-track"
                    role="img"
                    aria-label={`Money Flow Score ${moneyFlowScore} out of 100`}
                  >
                    <span
                      style={{
                        width: `${moneyFlowScore}%`,
                      }}
                    />
                  </div>

                  <div className="score-breakdown">
                    <div>
                      <span>Monthly flexibility</span>
                      <strong>
                        {Math.round(cashFlowPoints)} / 40
                      </strong>
                      <small>
                        {money(left)} left after planned costs and
                        savings
                      </small>
                    </div>

                    <div>
                      <span>Savings habit</span>
                      <strong>
                        {Math.round(savingsPoints)} / 30
                      </strong>
                      <small>
                        {(savingsRate * 100).toFixed(1)}% of income
                        saved monthly
                      </small>
                    </div>

                    <div>
                      <span>Emergency cushion</span>
                      <strong>
                        {Math.round(cushionPoints)} / 30
                      </strong>
                      <small>
                        {monthlyCushion.toFixed(1)} months of
                        essentials covered
                      </small>
                    </div>
                  </div>

                  <p className="notice score-note">
                    Score method: 40 points for monthly cash left
                    after planned expenses and savings, 30 for a
                    savings rate up to 20%, and 30 for up to three
                    months of essential expenses held in emergency
                    savings. A missing balance counts as zero
                    until entered. If your planned spending is
                    above your income, the score is capped below
                    40 and falls further the bigger the gap, even
                    if savings and cushion points look strong.
                  </p>
                </>
              ) : (
                <div className="score-empty">
                  <strong>Let’s build your picture.</strong>
                  <p className="notice">
                    Enter monthly income and at least one
                    essential expense to calculate your score.
                    Add your current emergency savings balance
                    for a more complete result.
                  </p>
                </div>
              )}
            </section>

            <section className="panel" id="how">
              <h2>Your next small steps</h2>
              <p className="sub">
                A practical starting point based on the numbers
                you entered.
              </p>

              <ol
                style={{
                  paddingLeft: 19,
                  lineHeight: 2.1,
                  fontSize: 13,
                  color: "#40536c",
                }}
              >
                <li>
                  Review subscriptions and flexible spending for
                  one realistic change.
                </li>
                <li>
                  Set a small automatic transfer on payday if
                  your budget allows it.
                </li>
                <li>
                  Check upcoming bills before their due dates to
                  avoid late fees.
                </li>
              </ol>

              <p className="notice">
                This tool is for education and planning, not
                individualized financial, tax, legal, or
                investment advice.
              </p>
            </section>
          </div>

          <aside className="sidecol">
            <section className="panel">
              <h2>Safety cushion</h2>
              <p className="sub">
                A starter goal: three months of essential expenses.
              </p>

              <div className="goal">
                <span className="eyebrow">
                  Suggested target
                </span>
                <br />
                <strong>{money(essentials * 3)}</strong>

                <div className="goalbar">
                  <span
                    style={{
                      width: `${Math.min(
                        100,
                        (monthlyCushion / 3) * 100
                      )}%`,
                    }}
                  />
                </div>

                <p className="notice">
                  Current balance: {money(nums.emergencyFund)} ·{" "}
                  {monthlyCushion.toFixed(1)} months covered
                </p>

                <p className="notice">
                  Based on your current essential-cost estimates.
                  This is a planning target, not a requirement.
                </p>

                <p className="notice">
                  Your emergency savings are compared with this
                  target automatically.
                </p>
              </div>
            </section>

            <section className="panel">
              <h2>Recent activity</h2>
              <p className="sub">
                Your latest saved plans on this device.
              </p>

              {history.length ? (
                history.map((item, index) => (
                  <div
                    className="activity"
                    key={`${item.date}-${index}`}
                  >
                    <div>
                      {item.label}
                      <small>{item.date}</small>
                    </div>

                    <strong
                      className={
                        item.left >= 0
                          ? "positive"
                          : "negative"
                      }
                    >
                      {money(item.left)}
                    </strong>
                  </div>
                ))
              ) : (
                <p className="notice">
                  No saved activity yet. Save your budget to see
                  it here.
                </p>
              )}
            </section>

            <section className="panel" id="help">
              <h2>Financial support resources</h2>
              <p className="sub">
                Choose resources that match your country.
                Availability and eligibility vary; check each
                organization directly.
              </p>

              {[
                [
                  "Pakistan — SECP",
                  "https://www.secp.gov.pk/",
                ],
                [
                  "United States — 211 assistance",
                  "https://www.211.org/",
                ],
                [
                  "United States — NFCC counseling",
                  "https://www.nfcc.org/",
                ],
                [
                  "United States — CFPB",
                  "https://www.consumerfinance.gov/",
                ],
                [
                  "United Kingdom — MoneyHelper",
                  "https://www.moneyhelper.org.uk/",
                ],
                [
                  "Australia — Moneysmart",
                  "https://moneysmart.gov.au/",
                ],
                [
                  "Canada — Financial Consumer Agency",
                  "https://www.canada.ca/en/financial-consumer-agency.html",
                ],
              ].map(([label, url]) => (
                <div className="activity" key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--green)",
                      textDecoration: "none",
                    }}
                  >
                    {label} ↗
                  </a>
                </div>
              ))}
            </section>

            <section className="panel">
              <span className="eyebrow">
                MY MONEY FLOW
              </span>
              <h2 style={{ marginTop: 8 }}>
                Plan better. Save smarter.
              </h2>
              <p className="sub">
                Your money management workspace. Use the free
                planner and tools to organize your budget, savings,
                bills and expenses.
              </p>
            </section>
          </aside>
        </div>

          <div className="all-tools-suite">
            <AllToolsPanel currency={currency} locale={locale} />
            <FinancialToolkit
              currency={currency}
              locale={locale}
            />
          </div>



        {authOpen && (
          <div
            className="auth-modal-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setAuthOpen(false);
            }}
          >
            <section
              id="account"
              className="panel account-panel auth-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="account-modal-title"
              aria-label="Account access"
            >
              <button type="button" className="auth-modal-close" onClick={() => setAuthOpen(false)} aria-label="Close account window">×</button>
            <div className="account-layout">
              <div>
                <div className="eyebrow">
                  MY MONEY FLOW · SECURE ACCESS
                </div>

                <h2 id="account-modal-title" style={{ fontSize: 25, marginTop: 12 }}>
                  {session
                    ? "Your account is connected."
                    : "Your personal money workspace."}
                </h2>

                <p className="sub" style={{ marginTop: 10 }}>
                  {session
                    ? "Your account is active. Your saved budget can sync with your account."
                    : "Sign in to access your saved budget across devices and keep your money planning organized."}
                </p>

                {session ? (
                  <div className="account-status">
                    <div className="eyebrow">
                      CONNECTION STATUS
                    </div>

                    <h3
                      style={{
                        margin: "10px 0",
                        color: "#087a55",
                      }}
                    >
                      ● Account online
                    </h3>

                    <p
                      className="notice"
                      style={{
                        margin: 0,
                        overflowWrap: "anywhere",
                      }}
                    >
                      Signed in as: {session.user.email}
                    </p>

                    <button
                      className="btn ghost"
                      style={{ marginTop: 18 }}
                      onClick={signOut}
                      disabled={authBusy || deleteBusy}
                    >
                      Sign out
                    </button>

                    <div
                      style={{
                        marginTop: 24,
                        paddingTop: 18,
                        borderTop: "1px solid #e5e7eb",
                      }}
                    >
                      <h3 style={{ margin: "0 0 8px", color: "#b42318" }}>
                        Delete account and data
                      </h3>
                      <p className="notice" style={{ margin: 0 }}>
                        This permanently deletes your cloud budget
                        and toolkit data, removes this account&apos;s
                        data from this device, and deletes your
                        sign-in where automatic removal is available.
                        It cannot be undone. Export a backup first if
                        you want to keep a copy.
                      </p>
                      <div className="field" style={{ marginTop: 12 }}>
                        <label htmlFor="delete-account-confirm">
                          Type DELETE to confirm
                        </label>
                        <input
                          id="delete-account-confirm"
                          type="text"
                          autoComplete="off"
                          value={deleteConfirm}
                          onChange={(e) =>
                            setDeleteConfirm(e.target.value)
                          }
                          placeholder="DELETE"
                          disabled={deleteBusy}
                        />
                      </div>
                      <button
                        type="button"
                        className="btn"
                        style={{
                          marginTop: 12,
                          background: "#b42318",
                          borderColor: "#b42318",
                          color: "#fff",
                        }}
                        onClick={() => void deleteAccount()}
                        disabled={
                          deleteBusy ||
                          deleteConfirm.trim() !== "DELETE"
                        }
                      >
                        {deleteBusy
                          ? "Deleting…"
                          : "Permanently delete my account"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="formgrid">
                      <div className="field">
                        <label htmlFor="account-email">
                          Email
                        </label>
                        <input
                          id="account-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) =>
                            setEmail(e.target.value)
                          }
                          placeholder="you@example.com"
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="account-password">
                          Password
                        </label>
                        <input
                          id="account-password"
                          type="password"
                          autoComplete="current-password"
                          value={password}
                          onChange={(e) =>
                            setPassword(e.target.value)
                          }
                          placeholder="At least 8 characters"
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: 9,
                        marginTop: 15,
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        className="btn"
                        disabled={authBusy}
                        onClick={() => void signIn("in")}
                      >
                        {authBusy ? "Please wait…" : "Sign in"}
                      </button>

                      <button
                        className="btn secondary"
                        disabled={authBusy}
                        onClick={() => void signIn("up")}
                      >
                        Create account
                      </button>

                      <button
                        className="btn ghost"
                        disabled={authBusy}
                        onClick={() => void signInWithGoogle()}
                      >
                        Continue with Google
                      </button>

                      <button
                        className="btn ghost"
                        disabled={authBusy}
                        onClick={() => void resetPassword()}
                      >
                        Forgot password
                      </button>
                    </div>

                    <p
                      className="notice"
                      style={{ marginTop: 16 }}
                    >
                      By continuing, you agree to our{" "}
                      <a href="/terms">Terms</a> and{" "}
                      <a href="/privacy">Privacy Policy</a>. Never
                      enter bank passwords or full card numbers
                      here.
                    </p>
                  </>
                )}

                <div
                  className="toast"
                  role="status"
                  aria-live="polite"
                >
                  {toast}
                </div>
              </div>

              <div
                className="account-visual"
                aria-hidden="true"
              >
                <div className="account-orbit" />
                <div className="account-orbit second" />
                <div className="account-orb">↗</div>
              </div>
            </div>
            </section>
          </div>
        )}



        {/* SEO CONTENT SECTION */}
        <section
          className="panel"
          aria-labelledby="budget-planner-guide"
        >
          <div className="eyebrow">
            SMARTER MONEY MANAGEMENT
          </div>

          <h2 id="budget-planner-guide">
            A Simple Monthly Budget Planner for Everyday Life
          </h2>

          <p className="sub">
            A good budget helps you understand your income,
            manage regular expenses and make informed decisions
            about your money. MY MONEY FLOW brings your monthly
            financial picture together in one simple workspace.
          </p>

          <h3>Plan Your Monthly Income and Expenses</h3>
          <p>
            Start by entering your monthly take-home income.
            Add housing, utilities, groceries, transportation,
            healthcare, debt payments and other regular costs.
            Your budget updates automatically to show how much
            money remains after planned expenses and savings.
          </p>

          <h3>Build Savings and an Emergency Fund</h3>
          <p>
            Set a monthly savings contribution and track your
            current emergency savings balance. The planner
            estimates a starter emergency fund target based on
            your essential monthly expenses, helping you monitor
            your progress over time.
          </p>

          <h3>Understand Your Spending and Cash Flow</h3>
          <p>
            Review your income, expenses and remaining balance
            in one place. Use the Money Flow Score as a simple
            planning guide to understand monthly flexibility,
            savings habits and your emergency financial cushion.
          </p>

          <h3>Free Personal Finance Tools in One Place</h3>
          <p>
            Explore budgeting, savings, debt and bill management
            resources with MY MONEY FLOW. Save your budget,
            download your figures as a CSV file and keep a backup
            of your planning data. Your entries are manually
            provided; the planner does not connect to bank
            accounts or initiate payments.
          </p>

          <p>
            Ready to get started?{" "}
            <a href="#planner">
              Create your monthly budget
            </a>{" "}
            and take your first step toward better money
            management.
          </p>
        </section>

                  <section className="marketing-features" id="features" aria-labelledby="features-title">
                    <div className="marketing-section-head">
                      <span className="eyebrow">One workspace. More financial clarity.</span>
                      <h2 id="features-title">Everything you need to manage your money</h2>
                      <p>Bring your monthly plan, everyday spending, savings goals and financial progress together in one organized place.</p>
                    </div>
                    <div className="marketing-feature-grid">
                      <article className="marketing-feature-card"><span className="marketing-feature-icon" aria-hidden="true">↗</span><h3>Plan your monthly budget</h3><p>Map income, essential costs and flexible spending, then see what remains available.</p></article>
                      <article className="marketing-feature-card"><span className="marketing-feature-icon" aria-hidden="true">▤</span><h3>Track everyday spending</h3><p>Record expenses, organize categories and understand where your money goes.</p></article>
                      <article className="marketing-feature-card"><span className="marketing-feature-icon" aria-hidden="true">◎</span><h3>Build savings goals</h3><p>Set targets, follow your progress and plan a realistic contribution.</p></article>
                      <article className="marketing-feature-card"><span className="marketing-feature-icon" aria-hidden="true">▣</span><h3>Stay ahead of bills</h3><p>Keep bill dates and recurring subscriptions visible so fewer details get missed.</p></article>
                      <article className="marketing-feature-card"><span className="marketing-feature-icon" aria-hidden="true">⌁</span><h3>Understand your debt</h3><p>Organize balances and payments, and explore a clearer payoff plan.</p></article>
                      <article className="marketing-feature-card"><span className="marketing-feature-icon" aria-hidden="true">▥</span><h3>Review your progress</h3><p>Use your financial overview and reports to make more informed money decisions.</p></article>
                    </div>
                  </section>
          
                  <section className="marketing-features" aria-labelledby="how-it-works-title">
                    <div className="marketing-section-head">
                      <span className="eyebrow">A simple place to start</span>
                      <h2 id="how-it-works-title">Make your money plan in three steps</h2>
                      <p>No complicated setup. Start with the information you know and improve your plan over time.</p>
                    </div>
                    <div className="marketing-steps">
                      <article className="marketing-step"><strong>1</strong><h3>Add your income</h3><p>Enter your take-home income and choose the currency you want to display.</p></article>
                      <article className="marketing-step"><strong>2</strong><h3>Organize your money</h3><p>Add monthly costs, savings and the other financial details you want to track.</p></article>
                      <article className="marketing-step"><strong>3</strong><h3>Review and adjust</h3><p>See your available balance, check your plan and make changes as life changes.</p></article>
                    </div>
                  </section>
          
                  <section className="marketing-features" aria-labelledby="privacy-title">
                    <div className="marketing-section-head">
                      <span className="eyebrow">Your information matters</span>
                      <h2 id="privacy-title">A clearer view, with control over your data</h2>
                      <p>Start without connecting a bank. Enter your figures yourself, keep a local copy in your browser, and use the account features available when you choose to sign in. Review the privacy page to understand current data handling.</p>
                    </div>
                    <a className="btn secondary" href="/privacy">Read our privacy approach</a>
                  </section>
          
                  <AdSlot />

          <DailyBoost />

          <MoneyFaq />

      </main>

      <footer className="footer">
        <div className="shell footerrow">
          <div>
            <div
              className="brand"
              style={{ fontSize: 16 }}
            >
              <span className="brandmark" aria-hidden="true"><svg viewBox="0 0 52 52" role="img" focusable="false"><defs><linearGradient id="mffFlowMark" x1="5" y1="4" x2="47" y2="48" gradientUnits="userSpaceOnUse"><stop stopColor="#E0FF91"/><stop offset=".52" stopColor="#42DDAF"/><stop offset="1" stopColor="#58C9E4"/></linearGradient><linearGradient id="mffFlowCore" x1="12" y1="13" x2="42" y2="39" gradientUnits="userSpaceOnUse"><stop stopColor="#173E42"/><stop offset="1" stopColor="#0D293A"/></linearGradient></defs><rect x="1.5" y="1.5" width="49" height="49" rx="16" fill="url(#mffFlowMark)"/><path d="M9 14.5a5.5 5.5 0 0 1 5.5-5.5h23A5.5 5.5 0 0 1 43 14.5v23a5.5 5.5 0 0 1-5.5 5.5h-23A5.5 5.5 0 0 1 9 37.5v-23Z" fill="url(#mffFlowCore)"/><path d="M14 34.5V20.2c0-2.2 2.7-3.1 4-1.3l7.7 10.2 7.8-10.2c1.3-1.8 4-0.9 4 1.3v14.3" fill="none" stroke="url(#mffFlowMark)" strokeWidth="4.1" strokeLinecap="round" strokeLinejoin="round"/><path d="M33.5 12.7h6.2v6.2" fill="none" stroke="#DFFF91" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/><path d="m39.5 13-7.1 7.1" fill="none" stroke="#DFFF91" strokeWidth="2.3" strokeLinecap="round"/></svg></span> MY MONEY FLOW
            </div>
            <p>
              Plan better. Save smarter. Take control of your money.
            </p>
          </div>

          <div>
            <a href="/about" style={{ color: "inherit" }}>
              About & Methods
            </a>{" "}
            ·{" "}
            <a href="/privacy" style={{ color: "inherit" }}>
              Privacy
            </a>{" "}
            ·{" "}
            <a href="/terms" style={{ color: "inherit" }}>
              Terms
            </a>{" "}
            ·{" "}
            <a href="/blog" style={{ color: "inherit" }}>
              Money Guides
            </a>{" "}
            ·{" "}
            <a href="/contact" style={{ color: "inherit" }}>
              Contact
            </a>

            <p>
              © {new Date().getFullYear()} MY MONEY FLOW. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
