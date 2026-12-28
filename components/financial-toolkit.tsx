
"use client";

import { useEffect, useMemo, useState } from "react";
import { formatCurrency } from "@/lib/currency";
import { useAuth } from "./auth-provider";
import { supabase } from "./supabase";
import { trackFirstUseEvent } from "@/lib/analytics-events.mjs";

type Goal = { id: string; name: string; target: number; saved: number; monthly: number; deadline: string };
type Bill = { id: string; name: string; amount: number; due: string; paid: boolean };
type Debt = { id: string; name: string; balance: number; apr: number; payment: number };
type Transaction = { id: string; name: string; category: string; amount: number; date: string };
type Subscription = { id: string; name: string; amount: number; frequency: "monthly" | "yearly"; nextDate: string; active: boolean };
type Store = { goals: Goal[]; bills: Bill[]; debts: Debt[]; transactions: Transaction[]; subscriptions: Subscription[] };

type ToolkitTab = "goals" | "bills" | "debts" | "spending" | "subscriptions" | "backup";

const KEY = "br-toolkit-v1";
const empty: Store = { goals: [], bills: [], debts: [], transactions: [], subscriptions: [] };
const id = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const amount = (n: number, currency: string, locale: string) => formatCurrency(n, currency, locale);
const num = (v: string) => Math.min(999999999, Math.max(0, Number.isFinite(Number(v)) ? Number(v) : 0));

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const monthKey = (date: string) => date.slice(0, 7);

const displayDate = (date: string, locale: string) =>
  validDate(date) ? new Date(`${date}T12:00:00`).toLocaleDateString(locale) : date;

const validDate = (value: unknown): value is string => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

const validName = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.length <= 120;

const validId = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.length <= 80;

const validAmount = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 999999999;

export function sanitizeToolkitBackup(value: unknown): Store {
  const source = value && typeof value === "object" && !Array.isArray(value)
    ? value as Partial<Store>
    : {};
  return sanitizeStore(source);
}

function sanitizeStore(value: Partial<Store> | null | undefined): Store {
  const list = (input: unknown): unknown[] => Array.isArray(input) ? input.slice(0, 1000) : [];

  // Rebuild every accepted record from an explicit field allowlist. This drops
  // unexpected properties from untrusted backup/cloud JSON before it is stored.
  const goals = list(value?.goals)
    .filter((item): item is Goal => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return false;
      const x = item as Goal;
      return validId(x.id) && validName(x.name) &&
        validAmount(x.target) && x.target > 0 &&
        validAmount(x.saved) && validAmount(x.monthly) && x.saved <= x.target &&
        (!x.deadline || validDate(x.deadline));
    })
    .map(x => ({
      id: x.id,
      name: x.name.trim(),
      target: x.target,
      saved: x.saved,
      monthly: x.monthly,
      deadline: validDate(x.deadline) ? x.deadline : "",
    }));

  const bills = list(value?.bills)
    .filter((item): item is Bill => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return false;
      const x = item as Bill;
      return validId(x.id) && validName(x.name) &&
        validAmount(x.amount) && x.amount > 0 &&
        validDate(x.due) && typeof x.paid === "boolean";
    })
    .map(x => ({ id: x.id, name: x.name.trim(), amount: x.amount, due: x.due, paid: x.paid }));

  const debts = list(value?.debts)
    .filter((item): item is Debt => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return false;
      const x = item as Debt;
      return validId(x.id) && validName(x.name) &&
        validAmount(x.balance) && x.balance > 0 &&
        typeof x.apr === "number" && Number.isFinite(x.apr) &&
        x.apr >= 0 && x.apr <= 100 &&
        validAmount(x.payment) && x.payment > 0;
    })
    .map(x => ({ id: x.id, name: x.name.trim(), balance: x.balance, apr: x.apr, payment: x.payment }));

  const transactions = list(value?.transactions)
    .filter((item): item is Transaction => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return false;
      const x = item as Transaction;
      return validId(x.id) && validName(x.name) && validName(x.category) &&
        validAmount(x.amount) && x.amount > 0 && validDate(x.date);
    })
    .map(x => ({
      id: x.id,
      name: x.name.trim(),
      category: x.category.trim(),
      amount: x.amount,
      date: x.date,
    }));

  const subscriptions = list(value?.subscriptions)
    .filter((item): item is Subscription => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return false;
      const x = item as Subscription;
      return validId(x.id) && validName(x.name) &&
        validAmount(x.amount) && x.amount > 0 &&
        (x.frequency === "monthly" || x.frequency === "yearly") &&
        validDate(x.nextDate) && typeof x.active === "boolean";
    })
    .map(x => ({
      id: x.id,
      name: x.name.trim(),
      amount: x.amount,
      frequency: x.frequency,
      nextDate: x.nextDate,
      active: x.active,
    }));

  return { goals, bills, debts, transactions, subscriptions };
}

function payoffMonths(balance: number, apr: number, payment: number): number | null {
  if (balance <= 0) return 0;
  if (payment <= 0 || apr < 0 || apr > 100) return null;

  const monthlyRate = apr / 1200;
  if (monthlyRate === 0) { const m = Math.ceil(balance / payment); return m <= 1200 ? m : null; }

  const interest = balance * monthlyRate;
  if (payment <= interest) return null;

  const months = Math.ceil(
    -Math.log(1 - (monthlyRate * balance) / payment) / Math.log(1 + monthlyRate)
  );

  return Number.isFinite(months) && months > 0 && months <= 1200 ? months : null;
}

export default function FinancialToolkit({
  currency,
  locale,
  initialTab = "goals"
}: {
  currency: string;
  locale: string;
  initialTab?: ToolkitTab;
}) {
  const { session, ready: authReady } = useAuth();
  const userId = session?.user?.id ?? null;
  const storageScope = userId || "guest";

  const [data, setData] = useState<Store>(empty);
  const [tab, setTab] = useState<ToolkitTab>(initialTab);

  useEffect(() => {
    const syncTabFromHash = () => {
      const match = window.location.hash.match(/^#financial-toolkit-(goals|bills|debts|spending|subscriptions|backup)$/);
      if (match) setTab(match[1] as ToolkitTab);
    };
    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);
  const [loadedScope, setLoadedScope] = useState("");
  const [notice, setNotice] = useState("");
  const [syncStatus, setSyncStatus] = useState("Connecting...");
  const [cloudSyncReady, setCloudSyncReady] = useState(false);

  const loaded = loadedScope === storageScope;

  const [goal, setGoal] = useState({ name: "", target: "", saved: "", monthly: "", deadline: "" });
  const [bill, setBill] = useState({ name: "", amount: "", due: today() });
  const [debt, setDebt] = useState({ name: "", balance: "", apr: "", payment: "" });
  const [tx, setTx] = useState({ name: "", category: "Groceries", amount: "", date: today() });
  const [sub, setSub] = useState({
    name: "",
    amount: "",
    frequency: "monthly" as "monthly" | "yearly",
    nextDate: today()
  });

  // Load the correct data for the signed-in account, or guest browser storage.
  useEffect(() => {
    if (!authReady) return;

    let active = true;
    setLoadedScope("");
    setCloudSyncReady(false);
    setData(empty);

    const loadData = async () => {
      const localKey = userId ? `${KEY}:${userId}` : KEY;

      if (userId && supabase) {
        const client = supabase;
        setSyncStatus("Loading your cloud data...");

        try {
          const { data: row, error } = await client
            .from("financial_toolkits")
            .select("data")
            .eq("user_id", userId)
            .maybeSingle();

          if (error) throw error;

          if (!active) return;

          if (row) {
            const cloudData = sanitizeStore(row.data as Partial<Store>);
            setData(cloudData);

            try {
              localStorage.setItem(localKey, JSON.stringify(cloudData));
            } catch {
              // Cloud data remains available even if local browser storage is full.
            }

            setSyncStatus("Cloud sync connected");
            setCloudSyncReady(true);
            setLoadedScope(storageScope);
            return;
          }

          // New accounts use only their own account-scoped local data.
          // Guest data is never imported automatically on shared devices.
          let startingData = empty;

          try {
            const accountRaw = localStorage.getItem(localKey);
            if (accountRaw) startingData = sanitizeStore(JSON.parse(accountRaw));
          } catch {
            setNotice("We couldn't read some account-specific browser data. You can still restore a backup.");
          }

          const { error: saveError } = await client
            .from("financial_toolkits")
            .upsert(
              {
                user_id: userId,
                data: startingData,
                updated_at: new Date().toISOString()
              },
              { onConflict: "user_id" }
            );

          if (!active) return;

          setData(startingData);

          try {
            localStorage.setItem(localKey, JSON.stringify(startingData));
          } catch {
            // The cloud copy is the primary copy for signed-in users.
          }

          if (saveError) {
            setCloudSyncReady(false);
            setSyncStatus("Cloud sync needs attention");
            setNotice("Your data loaded on this device, but the first cloud save did not complete. Please check your connection.");
          } else {
            setCloudSyncReady(true);
            setSyncStatus("Cloud sync connected");
          }

          setLoadedScope(storageScope);
          return;
        } catch {
          if (!active) return;

          // If the cloud cannot be reached, preserve the account's local copy.
          let localData = empty;
          try {
            const raw = localStorage.getItem(localKey);
            if (raw) localData = sanitizeStore(JSON.parse(raw));
          } catch {
            setNotice("We couldn't read saved toolkit data. You can restore a backup.");
          }

          setData(localData);
          setCloudSyncReady(false);
          setSyncStatus("Cloud unavailable — using this device");
          setNotice("Cloud data could not be loaded right now. Your local copy is available; please check your connection before making important changes.");
          setLoadedScope(storageScope);
          return;
        }
      }

      // Guest mode: use the original browser storage.
      let localData = empty;
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) localData = sanitizeStore(JSON.parse(raw));
      } catch {
        setNotice("We couldn't read saved toolkit data. You can still add new items or restore a backup.");
      }

      if (!active) return;

      setData(localData);
      setSyncStatus("Saved on this device");
      setLoadedScope(storageScope);
    };

    void loadData();

    return () => {
      active = false;
    };
  }, [authReady, userId, storageScope]);

  // Keep a local copy as a safety net.
  useEffect(() => {
    if (!loaded) return;

    const localKey = userId ? `${KEY}:${userId}` : KEY;

    try {
      localStorage.setItem(localKey, JSON.stringify(data));
    } catch {
      setNotice("Browser storage is full or unavailable. Download a backup and check your browser storage.");
    }
  }, [data, loaded, userId, cloudSyncReady]);

  // Save signed-in users' toolkit data to Supabase.
  useEffect(() => {
    if (!loaded || !userId || !supabase || !cloudSyncReady) return;

    const client = supabase;

    setSyncStatus("Saving to cloud...");

    const timeout = window.setTimeout(async () => {
      const { error } = await client
        .from("financial_toolkits")
        .upsert(
          {
            user_id: userId,
            data,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id" }
        );

      if (error) {
        setSyncStatus("Cloud sync needs attention");
        setNotice("Your changes are saved on this device, but cloud sync failed. Check your internet connection and try again.");
      } else {
        setSyncStatus("Cloud sync connected");
      }
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [data, loaded, userId]);

  const currentMonth = monthKey(today());

  const totals = useMemo(() => ({
    bills: data.bills.filter(x => !x.paid).reduce((s, x) => s + (Number(x.amount) || 0), 0),
    debt: data.debts.reduce((s, x) => s + (Number(x.balance) || 0), 0),
    spending: data.transactions.filter(x => monthKey(x.date) === currentMonth).reduce((s, x) => s + (Number(x.amount) || 0), 0),
    subscriptions: data.subscriptions.filter(x => x.active).reduce((s, x) => s + (Number(x.amount) || 0) / (x.frequency === "yearly" ? 12 : 1), 0)
  }), [data, currentMonth]);

  const addGoal = () => {
    const target = num(goal.target);
    const saved = num(goal.saved);

    if (!goal.name.trim() || target <= 0 || saved > target) {
      setNotice("Add a goal name and target. Your saved amount cannot be greater than the target.");
      return;
    }

    setData(d => ({
      ...d,
      goals: [{ id: id(), name: goal.name.trim(), target, saved, monthly: num(goal.monthly), deadline: goal.deadline }, ...d.goals]
    }));

    trackFirstUseEvent("goal_added");
    setGoal({ name: "", target: "", saved: "", monthly: "", deadline: "" });
    setNotice("Savings goal added.");
  };

  const addBill = () => {
    if (!bill.name.trim() || num(bill.amount) <= 0 || !bill.due) {
      setNotice("Add a bill name, amount and due date.");
      return;
    }

    setData(d => ({
      ...d,
      bills: [...d.bills, { id: id(), name: bill.name.trim(), amount: num(bill.amount), due: bill.due, paid: false }]
        .sort((a, b) => a.due.localeCompare(b.due))
    }));

    trackFirstUseEvent("bill_added");
    setBill({ name: "", amount: "", due: today() });
    setNotice("Bill added.");
  };

  const addDebt = () => {
    if (!debt.name.trim() || num(debt.balance) <= 0 || num(debt.payment) <= 0 || num(debt.apr) > 100) {
      setNotice("Enter a debt name, balance, monthly payment and APR between 0% and 100%.");
      return;
    }

    setData(d => ({
      ...d,
      debts: [...d.debts, { id: id(), name: debt.name.trim(), balance: num(debt.balance), apr: num(debt.apr), payment: num(debt.payment) }]
    }));

    trackFirstUseEvent("debt_added");
    setDebt({ name: "", balance: "", apr: "", payment: "" });
    setNotice("Debt added.");
  };

  const addTransaction = () => {
    if (!tx.name.trim() || num(tx.amount) <= 0 || !tx.date) {
      setNotice("Add a description, amount and date.");
      return;
    }

    setData(d => ({
      ...d,
      transactions: [{ id: id(), name: tx.name.trim(), category: tx.category, amount: num(tx.amount), date: tx.date }, ...d.transactions].slice(0, 1000)
    }));

    trackFirstUseEvent("expense_recorded");
    setTx({ name: "", category: "Groceries", amount: "", date: today() });
    setNotice("Expense recorded.");
  };

  const addSubscription = () => {
    if (!sub.name.trim() || num(sub.amount) <= 0 || !sub.nextDate) {
      setNotice("Add a subscription name, amount and next billing date.");
      return;
    }

    setData(d => ({
      ...d,
      subscriptions: [{ id: id(), name: sub.name.trim(), amount: num(sub.amount), frequency: sub.frequency, nextDate: sub.nextDate, active: true }, ...d.subscriptions]
    }));

    trackFirstUseEvent("subscription_added");
    setSub({ name: "", amount: "", frequency: "monthly", nextDate: today() });
    setNotice("Subscription added.");
  };

  const backup = () => {
    const blob = new Blob(
      [JSON.stringify({ version: 3, exportedAt: new Date().toISOString(), currency, locale, ...data }, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `my-money-flow-backup-${today()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice("Your toolkit backup has been downloaded.");
  };

  const restore = async (file?: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setNotice("This toolkit backup is larger than 5 MB. Choose a smaller backup file.");
      return;
    }

    try {
      const parsed = JSON.parse(await file.text()) as Partial<Store> & {
        version?: number;
        currency?: string;
        locale?: string;
      };

      if (
        !parsed ||
        !Array.isArray(parsed.goals) ||
        !Array.isArray(parsed.bills) ||
        !Array.isArray(parsed.debts) ||
        !Array.isArray(parsed.transactions) ||
        (parsed.subscriptions !== undefined && !Array.isArray(parsed.subscriptions))
      ) {
        throw new Error("Invalid backup");
      }

      const lists = [parsed.goals, parsed.bills, parsed.debts, parsed.transactions, parsed.subscriptions || []];
      if (lists.some(list => list.length > 1000)) throw new Error("Backup too large");

      const incoming = sanitizeStore(parsed);
      const count = (st: Store) => st.goals.length + st.bills.length + st.debts.length + st.transactions.length + st.subscriptions.length;
      if (!window.confirm(`Replace your current toolkit data (${count(data)} records) with this backup (${count(incoming)} records)? This cannot be undone.`)) {
        setNotice("Restore cancelled. Your current data was not changed.");
        return;
      }
      setData(incoming);
      setNotice(
        parsed.currency && parsed.currency !== currency
          ? `Backup amounts were restored. Note: this backup was labeled ${parsed.currency}; your current display is ${currency}. No currency conversion was performed.`
          : "Backup restored. Your restored data will be saved to your account when cloud sync completes."
      );
    } catch {
      setNotice("That file isn't a valid MY MONEY FLOW toolkit backup. Your current data was not changed.");
    }
  };

  const remove = (kind: keyof Store, itemId: string) =>
    setData(d => ({ ...d, [kind]: (d[kind] as { id: string }[]).filter(x => x.id !== itemId) }));

  const tabs: { id: ToolkitTab; label: string }[] = [
    { id: "goals", label: "Savings goals" },
    { id: "bills", label: "Bill tracker" },
    { id: "debts", label: "Debt planner" },
    { id: "spending", label: "Spending log" },
    { id: "subscriptions", label: "Subscriptions" },
    { id: "backup", label: "Data backup" }
  ];

  return (
    <section className="panel toolkit" id="financial-toolkit">
      <div className="toolkit-head">
        <div>
          <span className="eyebrow">Your next level</span>
          <h2>Financial toolkit</h2>
          <p className="sub">
            Plan ahead, track the details, and keep your financial picture organized.
            {userId
              ? " Your toolkit syncs to your signed-in account."
              : " Your toolkit is saved in this browser. Sign in to use account cloud sync."}
          </p>
        </div>
        <span className="pill">{userId ? syncStatus : "Saved on this device"}</span>
      </div>

      <div className="toolkit-stats" id="financial-toolkit-reports">
        <div><span>Unpaid bills</span><strong>{amount(totals.bills, currency, locale)}</strong></div>
        <div><span>Debt tracked</span><strong>{amount(totals.debt, currency, locale)}</strong></div>
        <div><span>Spending this month</span><strong>{amount(totals.spending, currency, locale)}</strong></div>
        <div><span>Subscriptions / month</span><strong>{amount(totals.subscriptions, currency, locale)}</strong></div>
      </div>

      <div className="tool-tabs" role="tablist" aria-label="Financial tools">
        {tabs.map(t => (
          <button id={`financial-toolkit-${t.id}`} key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={tab === t.id ? "active" : ""} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {!loaded && <p className="notice">Loading your financial toolkit...</p>}

      {loaded && tab === "goals" && (
        <div className="tool-content">
          <h3>Turn a goal into a monthly plan</h3>
          <p className="notice">Examples: emergency fund, a trip, education, a car repair fund, or a large purchase.</p>
          <div className="tool-form">
            <label>Goal name<input value={goal.name} onChange={e => setGoal({ ...goal, name: e.target.value })} placeholder="e.g. Emergency fund" maxLength={120} /></label>
            <label>Target amount ({currency})<input type="number" min="0.01" max="999999999" value={goal.target} onChange={e => setGoal({ ...goal, target: e.target.value })} /></label>
            <label>Already saved ({currency})<input type="number" min="0" value={goal.saved} onChange={e => setGoal({ ...goal, saved: e.target.value })} /></label>
            <label>Monthly contribution ({currency})<input type="number" min="0" value={goal.monthly} onChange={e => setGoal({ ...goal, monthly: e.target.value })} /></label>
            <label>Target date<input type="date" min={today()} value={goal.deadline} onChange={e => setGoal({ ...goal, deadline: e.target.value })} /></label>
            <button className="btn" type="button" onClick={addGoal}>Add savings goal</button>
          </div>

          {data.goals.length ? data.goals.map(g => {
            const pct = Math.min(100, g.target ? g.saved / g.target * 100 : 0);
            const remaining = Math.max(0, g.target - g.saved);

            return (
              <div className="tool-item" key={g.id}>
                <div className="tool-item-top">
                  <strong>{g.name}</strong>
                  <button className="text-button" type="button" onClick={() => remove("goals", g.id)}>Remove</button>
                </div>
                <div className="tool-progress"><span style={{ width: `${pct}%` }} /></div>
                <p className="notice">{amount(g.saved, currency, locale)} saved of {amount(g.target, currency, locale)} · {pct.toFixed(0)}% complete · {amount(remaining, currency, locale)} to go</p>
                <p className="notice">
                  {remaining === 0
                    ? "Goal reached. Well done."
                    : g.monthly > 0
                      ? `At ${amount(g.monthly, currency, locale)}/month: about ${Math.ceil(remaining / g.monthly)} months remaining.`
                      : "Add a monthly contribution to estimate your timeline."}
                  {" "}{g.deadline ? `Target date: ${displayDate(g.deadline, locale)}.` : ""}
                </p>
              </div>
            );
          }) : <p className="empty-tool">No goals yet. Add one above to start tracking progress.</p>}
        </div>
      )}

      {loaded && tab === "bills" && (
        <div className="tool-content">
          <h3>Keep upcoming bills visible</h3>
          <div className="tool-form">
            <label>Bill name<input value={bill.name} onChange={e => setBill({ ...bill, name: e.target.value })} placeholder="e.g. Electricity" maxLength={120} /></label>
            <label>Amount ({currency})<input type="number" min="0.01" value={bill.amount} onChange={e => setBill({ ...bill, amount: e.target.value })} /></label>
            <label>Due date<input type="date" value={bill.due} onChange={e => setBill({ ...bill, due: e.target.value })} /></label>
            <button className="btn" type="button" onClick={addBill}>Add bill</button>
          </div>

          {data.bills.length ? data.bills.map(b => (
            <div className="tool-item tool-row" key={b.id}>
              <label className="bill-check">
                <input type="checkbox" checked={b.paid} onChange={e => setData(d => ({ ...d, bills: d.bills.map(x => x.id === b.id ? { ...x, paid: e.target.checked } : x) }))} />
                <span>
                  <strong className={b.paid ? "is-paid" : ""}>{b.name}</strong>
                  <small>{b.paid ? "Paid" : b.due < today() ? `Overdue · Due ${displayDate(b.due, locale)}` : b.due === today() ? "Due today" : `Due ${displayDate(b.due, locale)}`}</small>
                </span>
              </label>
              <strong>{amount(b.amount, currency, locale)}</strong>
              <button className="text-button" type="button" onClick={() => remove("bills", b.id)}>Remove</button>
            </div>
          )) : <p className="empty-tool">No bills added yet.</p>}
        </div>
      )}

      {loaded && tab === "debts" && (
        <div className="tool-content">
          <h3>See what it takes to pay down debt</h3>
          <p className="notice">Estimates assume a fixed monthly payment and monthly interest. Actual lender calculations, fees and payment timing may differ.</p>
          <div className="tool-form">
            <label>Debt name<input value={debt.name} onChange={e => setDebt({ ...debt, name: e.target.value })} placeholder="e.g. Credit card" maxLength={120} /></label>
            <label>Current balance ({currency})<input type="number" min="0.01" value={debt.balance} onChange={e => setDebt({ ...debt, balance: e.target.value })} /></label>
            <label>APR (%)<input type="number" min="0" max="100" step="0.01" value={debt.apr} onChange={e => setDebt({ ...debt, apr: e.target.value })} /></label>
            <label>Monthly payment ({currency})<input type="number" min="0.01" value={debt.payment} onChange={e => setDebt({ ...debt, payment: e.target.value })} /></label>
            <button className="btn" type="button" onClick={addDebt}>Add debt</button>
          </div>

          {data.debts.length ? data.debts.map(d => {
            const months = payoffMonths(d.balance, d.apr, d.payment);
            return (
              <div className="tool-item" key={d.id}>
                <div className="tool-item-top">
                  <strong>{d.name}</strong>
                  <button className="text-button" type="button" onClick={() => remove("debts", d.id)}>Remove</button>
                </div>
                <p className="notice">Balance: {amount(d.balance, currency, locale)} · APR: {d.apr}% · Payment: {amount(d.payment, currency, locale)}/month</p>
                <p className="notice">
                  {months === null
                    ? "This payment may not cover monthly interest, or the payoff period is unusually long. Review the payment or ask your lender for an exact payoff figure."
                    : months === 0
                      ? "No balance remaining."
                      : `Estimated payoff: ${months} months (${(months / 12).toFixed(1)} years), excluding fees and rate changes.`}
                </p>
              </div>
            );
          }) : <p className="empty-tool">No debts tracked yet.</p>}
        </div>
      )}

      {loaded && tab === "spending" && (
        <div className="tool-content">
          <h3>Record day-to-day spending</h3>
          <div className="tool-form">
            <label>Description<input value={tx.name} onChange={e => setTx({ ...tx, name: e.target.value })} placeholder="e.g. Weekly groceries" maxLength={120} /></label>
            <label>Category<select value={tx.category} onChange={e => setTx({ ...tx, category: e.target.value })}>{["Housing", "Utilities", "Groceries", "Transport", "Health", "Debt", "Shopping", "Dining", "Entertainment", "Other"].map(c => <option key={c}>{c}</option>)}</select></label>
            <label>Amount ({currency})<input type="number" min="0.01" value={tx.amount} onChange={e => setTx({ ...tx, amount: e.target.value })} /></label>
            <label>Date<input type="date" value={tx.date} onChange={e => setTx({ ...tx, date: e.target.value })} /></label>
            <button className="btn" type="button" onClick={addTransaction}>Record expense</button>
          </div>

          {data.transactions.length ? (
            <>
              <div className="category-totals">
                {Array.from(
                  data.transactions.filter(x => monthKey(x.date) === currentMonth)
                    .reduce((m, x) => m.set(x.category, (m.get(x.category) || 0) + x.amount), new Map<string, number>())
                ).sort((a, b) => b[1] - a[1]).map(([c, n]) => (
                  <div key={c}><span>{c}</span><strong>{amount(n, currency, locale)}</strong></div>
                ))}
              </div>
              {data.transactions.slice(0, 30).map(x => (
                <div className="tool-item tool-row" key={x.id}>
                  <span><strong>{x.name}</strong><small>{x.category} · {displayDate(x.date, locale)}</small></span>
                  <strong>{amount(x.amount, currency, locale)}</strong>
                  <button className="text-button" type="button" onClick={() => remove("transactions", x.id)}>Remove</button>
                </div>
              ))}
              <p className="notice">Category totals show this month. Latest 30 entries are displayed; up to 1,000 are kept.</p>
            </>
          ) : <p className="empty-tool">No spending entries yet. Record purchases to see category totals.</p>}
        </div>
      )}

      {loaded && tab === "subscriptions" && (
        <div className="tool-content">
          <h3>Know what renews automatically</h3>
          <p className="notice">Track streaming, software, memberships and other recurring charges. This is a reminder list; it does not cancel subscriptions.</p>
          <div className="tool-form">
            <label>Service<input value={sub.name} onChange={e => setSub({ ...sub, name: e.target.value })} placeholder="e.g. Music subscription" maxLength={120} /></label>
            <label>Charge ({currency})<input type="number" min="0.01" value={sub.amount} onChange={e => setSub({ ...sub, amount: e.target.value })} /></label>
            <label>Frequency<select value={sub.frequency} onChange={e => setSub({ ...sub, frequency: e.target.value as "monthly" | "yearly" })}><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select></label>
            <label>Next billing date<input type="date" value={sub.nextDate} onChange={e => setSub({ ...sub, nextDate: e.target.value })} /></label>
            <button className="btn" type="button" onClick={addSubscription}>Add subscription</button>
          </div>

          {data.subscriptions.length ? data.subscriptions.map(x => (
            <div className="tool-item tool-row" key={x.id}>
              <span><strong>{x.name}</strong><small>{amount(x.amount, currency, locale)} / {x.frequency === "yearly" ? "year" : "month"} · Next charge {displayDate(x.nextDate, locale)} · {x.active ? "Active" : "Paused"}</small></span>
              <button className="text-button" type="button" onClick={() => setData(d => ({ ...d, subscriptions: d.subscriptions.map(s => s.id === x.id ? { ...s, active: !s.active } : s) }))}>{x.active ? "Pause" : "Resume"}</button>
              <button className="text-button" type="button" onClick={() => remove("subscriptions", x.id)}>Remove</button>
            </div>
          )) : <p className="empty-tool">No subscriptions tracked yet.</p>}
        </div>
      )}

      {loaded && tab === "backup" && (
        <div className="tool-content">
          <h3>Your data belongs to you</h3>
          <p className="notice">Download a portable JSON backup of goals, bills, debts, spending and subscriptions. Restoring replaces current toolkit data. Your main monthly budget is exported separately using its CSV/PDF controls.</p>
          <div className="actionrow">
            <button className="btn" type="button" onClick={backup}>Download backup</button>
            <label className="btn secondary file-label">
              Restore backup
              <input type="file" accept="application/json,.json" onChange={e => { void restore(e.target.files?.[0]); e.currentTarget.value = ""; }} />
            </label>
          </div>
          <p className="notice">
            Never share a backup publicly; it may contain personal financial details.
            {userId
              ? " Your toolkit is synced to your account and also kept in this browser as a local copy."
              : " Your toolkit records are stored in this browser until you sign in and enable account sync."}
          </p>
        </div>
      )}

      <p className="toast" role="status" aria-live="polite">{notice}</p>
    </section>
  );
}
