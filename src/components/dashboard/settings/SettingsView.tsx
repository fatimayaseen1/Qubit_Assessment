"use client";

import { motion } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Laptop,
  Loader2,
  Lock,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  SlidersHorizontal,
} from "lucide-react";
import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { useToast } from "@/components/ui/Toast";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { cn } from "@/lib/utils";
import { PageHeader } from "../PageHeader";

/* ───────────── Settings model (persisted per user) ───────────── */

type Settings = {
  notifications: {
    newOrders: boolean;
    lowStock: boolean;
    weeklyReport: boolean;
    teamActivity: boolean;
    productNews: boolean;
  };
  digest: "instant" | "daily" | "weekly";
  twoFactor: boolean;
  currency: "USD" | "EUR" | "GBP" | "PKR";
  timezone: string;
  dateFormat: "MDY" | "DMY" | "YMD";
};

const DEFAULT_SETTINGS: Settings = {
  notifications: { newOrders: true, lowStock: true, weeklyReport: true, teamActivity: false, productNews: false },
  digest: "daily",
  twoFactor: false,
  currency: "USD",
  timezone: "Europe/Paris",
  dateFormat: "MDY",
};

const SIDEBAR_KEY = "glowdesk:sidebar-collapsed";

type TabKey = "notifications" | "security" | "preferences";

const tabs: { key: TabKey; label: string; icon: typeof Bell }[] = [
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security", label: "Security", icon: ShieldCheck },
  { key: "preferences", label: "Preferences", icon: SlidersHorizontal },
];

/* ───────────── Shared layout pieces ───────────── */

function Panel({ title, description, children, footer }: { title: string; description: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <section className="rounded-3xl border border-plum-100 bg-ivory shadow-soft">
      <div className="border-b border-plum-100 px-5 py-4 sm:px-6">
        <h3 className="text-base font-semibold text-plum-900">{title}</h3>
        <p className="mt-0.5 text-sm text-plum-500">{description}</p>
      </div>
      <div className="px-5 sm:px-6">{children}</div>
      {footer && <div className="border-t border-plum-100 bg-cream/50 px-5 py-4 sm:px-6">{footer}</div>}
    </section>
  );
}

function AutoSaveNote() {
  return (
    <p className="flex items-center gap-2 text-xs text-plum-500">
      <CheckCircle2 className="size-3.5 text-emerald-600" /> Changes save automatically on this device.
    </p>
  );
}

/* ───────────── Notifications ───────────── */

function NotificationsTab({ settings, update, isAdmin }: { settings: Settings; update: (s: Settings) => void; isAdmin: boolean }) {
  const n = settings.notifications;
  const setN = (key: keyof Settings["notifications"], value: boolean) =>
    update({ ...settings, notifications: { ...n, [key]: value } });

  const rows: { key: keyof Settings["notifications"]; label: string; description: string; adminOnly?: boolean }[] = [
    { key: "newOrders", label: "New orders", description: "A heads-up whenever an order is placed in your store." },
    { key: "lowStock", label: "Low-stock alerts", description: "When a shade drops below its reorder level." },
    { key: "weeklyReport", label: "Weekly performance report", description: "Revenue, top shades and trends every Monday." },
    { key: "teamActivity", label: "Team activity", description: "When people join, change roles or are removed.", adminOnly: true },
    { key: "productNews", label: "Glowdesk product news", description: "New features and beauty-ops tips, about once a month." },
  ];

  return (
    <div className="space-y-6">
      <Panel title="Email notifications" description="Choose what lands in your inbox." footer={<AutoSaveNote />}>
        <div className="divide-y divide-plum-50">
          {rows
            .filter((r) => !r.adminOnly || isAdmin)
            .map((r) => (
              <Switch key={r.key} label={r.label} description={r.description} checked={n[r.key]} onChange={(v) => setN(r.key, v)} />
            ))}
        </div>
      </Panel>

      <Panel title="Delivery" description="How often non-urgent emails are bundled.">
        <div className="py-5 sm:max-w-xs">
          <Select
            label="Email digest"
            options={[
              { value: "instant", label: "Instantly" },
              { value: "daily", label: "Daily summary" },
              { value: "weekly", label: "Weekly summary" },
            ]}
            value={settings.digest}
            onChange={(e) => update({ ...settings, digest: e.target.value as Settings["digest"] })}
          />
        </div>
      </Panel>
    </div>
  );
}

/* ───────────── Security ───────────── */

function passwordStrength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const level = Math.min(Math.floor((score / 5) * 4), 3); // 0..3
  return { level, label: ["Weak", "Fair", "Good", "Strong"][level], color: ["bg-red-500", "bg-amber-500", "bg-emerald-500", "bg-emerald-600"][level] };
}

/** Browser + OS for the "this device" session row, read on the client only. */
function useThisDevice() {
  return useSyncExternalStore(
    () => () => {},
    () => {
      const ua = navigator.userAgent;
      const browser = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Browser";
      const os = /iPhone|iPad/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Mac OS X/.test(ua) ? "macOS" : /Windows/.test(ua) ? "Windows" : "Linux";
      return `${browser} on ${os}`;
    },
    () => "This browser",
  );
}

function SecurityTab({ settings, update }: { settings: Settings; update: (s: Settings) => void }) {
  const toast = useToast();
  const device = useThisDevice();
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Partial<typeof pw>>({});
  const [saving, setSaving] = useState(false);
  const [otherSessions, setOtherSessions] = useState([
    { id: "s1", label: "Safari on iPhone", where: "Paris, France", when: "2 hours ago", icon: Smartphone },
    { id: "s2", label: "Chrome on Windows", where: "London, UK", when: "3 days ago", icon: Laptop },
  ]);
  const strength = passwordStrength(pw.next);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found: Partial<typeof pw> = {};
    if (!pw.current) found.current = "Enter your current password.";
    if (pw.next.length < 8) found.next = "Use at least 8 characters.";
    else if (pw.next === pw.current) found.next = "Choose a password you haven't used here.";
    if (pw.confirm !== pw.next) found.confirm = "Passwords don't match.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    setSaving(false);
    setPw({ current: "", next: "", confirm: "" });
    toast({
      tone: "info",
      title: "Password form validated",
      description: "In this demo, sign-in passwords are set in the server's environment variables, so nothing was changed.",
    });
  }

  const field = (key: keyof typeof pw, label: string, autoComplete: string) => (
    <Input
      label={label}
      type={show ? "text" : "password"}
      icon={<Lock />}
      autoComplete={autoComplete}
      value={pw[key]}
      onChange={(e) => {
        setPw((p) => ({ ...p, [key]: e.target.value }));
        if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
      }}
      error={errors[key]}
    />
  );

  return (
    <div className="space-y-6">
      <Panel title="Change password" description="Use a long passphrase you don't use anywhere else.">
        <form onSubmit={onSubmit} noValidate className="space-y-4 py-5">
          <p className="flex items-start gap-2.5 rounded-xl bg-champagne-100/70 px-3.5 py-3 text-xs text-champagne-700">
            <Info className="mt-0.5 size-3.5 shrink-0" />
            Demo mode: accounts come from environment variables, so this form validates but doesn&apos;t change your
            sign-in password.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2 sm:max-w-[calc(50%-0.5rem)]">{field("current", "Current password", "current-password")}</div>
            <div>
              {field("next", "New password", "new-password")}
              {pw.next && (
                <div className="mt-2">
                  <div className="flex gap-1" aria-hidden>
                    {[0, 1, 2, 3].map((i) => (
                      <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors", i <= strength.level ? strength.color : "bg-plum-100")} />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-plum-500">
                    Strength: <span className="font-medium text-plum-800">{strength.label}</span>
                  </p>
                </div>
              )}
            </div>
            {field("confirm", "Confirm new password", "new-password")}
          </div>
          <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-plum-500 transition-colors hover:text-plum-900"
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {show ? "Hide" : "Show"} passwords
            </button>
            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
              {saving ? "Updating…" : "Update password"}
            </Button>
          </div>
        </form>
      </Panel>

      <Panel title="Two-factor authentication" description="Add a second step when signing in from a new device.">
        <Switch
          label="Authenticator app"
          description={settings.twoFactor ? "On — you'll be asked for a 6-digit code on new devices." : "Off — we recommend turning this on."}
          checked={settings.twoFactor}
          onChange={(v) => {
            update({ ...settings, twoFactor: v });
            toast({ tone: v ? "success" : "warning", title: v ? "Two-factor turned on" : "Two-factor turned off" });
          }}
        />
      </Panel>

      <Panel
        title="Active sessions"
        description="Devices currently signed in to your account."
        footer={
          <Button
            variant="outline"
            size="sm"
            disabled={otherSessions.length === 0}
            onClick={() => {
              setOtherSessions([]);
              toast({ title: "Signed out everywhere else", description: "Only this device is still signed in." });
            }}
          >
            Sign out of all other sessions
          </Button>
        }
      >
        <ul className="divide-y divide-plum-50">
          <li className="flex items-center gap-3 py-4">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
              <Laptop className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-plum-900">{device}</p>
              <p className="text-xs text-plum-500">This device · active now</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">Current</span>
          </li>
          {otherSessions.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.id} className="flex items-center gap-3 py-4">
                <span className="grid size-10 place-items-center rounded-xl bg-plum-50 text-plum-600">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-plum-900">{s.label}</p>
                  <p className="truncate text-xs text-plum-500">
                    {s.where} · {s.when}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setOtherSessions((list) => list.filter((x) => x.id !== s.id));
                    toast({ title: "Session signed out", description: s.label });
                  }}
                >
                  Sign out
                </Button>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}

/* ───────────── Preferences ───────────── */

function PreferencesTab({ settings, update, onResetAll }: { settings: Settings; update: (s: Settings) => void; onResetAll: () => void }) {
  const [collapsed, setCollapsed] = useLocalStorage(SIDEBAR_KEY, false);
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="space-y-6">
      <Panel title="Regional" description="Formats used across reports and exports." footer={<AutoSaveNote />}>
        <div className="grid gap-4 py-5 sm:grid-cols-3">
          <Select
            label="Currency"
            options={[
              { value: "USD", label: "US Dollar ($)" },
              { value: "EUR", label: "Euro (€)" },
              { value: "GBP", label: "British Pound (£)" },
              { value: "PKR", label: "Pakistani Rupee (₨)" },
            ]}
            value={settings.currency}
            onChange={(e) => update({ ...settings, currency: e.target.value as Settings["currency"] })}
          />
          <Select
            label="Time zone"
            options={[
              { value: "Europe/Paris", label: "Paris (CET)" },
              { value: "Europe/London", label: "London (GMT)" },
              { value: "Asia/Dubai", label: "Dubai (GST)" },
              { value: "Asia/Karachi", label: "Karachi (PKT)" },
              { value: "America/Toronto", label: "Toronto (EST)" },
            ]}
            value={settings.timezone}
            onChange={(e) => update({ ...settings, timezone: e.target.value })}
          />
          <Select
            label="Date format"
            options={[
              { value: "MDY", label: "Dec 2, 2026" },
              { value: "DMY", label: "2 Dec 2026" },
              { value: "YMD", label: "2026-12-02" },
            ]}
            value={settings.dateFormat}
            onChange={(e) => update({ ...settings, dateFormat: e.target.value as Settings["dateFormat"] })}
          />
        </div>
      </Panel>

      <Panel title="Workspace layout" description="Personalise how the dashboard looks for you.">
        <Switch
          label="Compact sidebar"
          description="Show icons only, with labels on hover. You can also toggle it from the sidebar edge."
          checked={collapsed}
          onChange={setCollapsed}
        />
      </Panel>

      <section className="rounded-3xl border border-red-200 bg-red-50/40 p-5 sm:p-6">
        <h3 className="text-base font-semibold text-red-800">Reset demo data</h3>
        <p className="mt-1 text-sm text-red-700/80">
          Clears users, profile details and settings saved in this browser and restores the original demo data.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button variant="danger" size="sm" onClick={onResetAll}>
                <RotateCcw className="size-4" /> Yes, reset everything
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" className="border-red-200 text-red-700 hover:border-red-300 hover:bg-red-50" onClick={() => setConfirming(true)}>
              <RotateCcw className="size-4" /> Reset demo data
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

/* ───────────── View ───────────── */

export function SettingsView() {
  const { user, isAdmin } = useAuth();
  const toast = useToast();
  const [tab, setTab] = useState<TabKey>("notifications");
  const [settings, setSettings] = useLocalStorage<Settings>(`glowdesk:settings:${user?.id ?? "anon"}`, DEFAULT_SETTINGS);

  function resetAll() {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith("glowdesk:"))
      .forEach((key) => window.localStorage.removeItem(key));
    toast({ tone: "info", title: "Demo data reset", description: "Reloading with fresh data…" });
    window.setTimeout(() => window.location.reload(), 700);
  }

  return (
    <>
      <PageHeader title="Settings" description="Notifications, security and workspace preferences." />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* Tabs: vertical on desktop, scrollable row on mobile */}
        <div
          role="tablist"
          aria-label="Settings sections"
          aria-orientation="vertical"
          className="grid grid-cols-3 gap-1 lg:sticky lg:top-28 lg:flex lg:h-fit lg:flex-col"
        >
          {tabs.map(({ key, label, icon: Icon }) => {
            const active = tab === key;
            return (
              <button
                key={key}
                id={`tab-${key}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`panel-${key}`}
                onClick={() => setTab(key)}
                className={cn(
                  "relative flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors sm:gap-2.5 sm:px-4 sm:text-sm lg:justify-start",
                  active ? "text-plum-900" : "text-plum-500 hover:bg-plum-50 hover:text-plum-900",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="settings-tab"
                    className="absolute inset-0 rounded-xl border border-plum-100 bg-ivory shadow-soft"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <Icon className={cn("relative size-4", active && "text-blush-600")} />
                <span className="relative">{label}</span>
              </button>
            );
          })}
        </div>

        <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-w-0">
          {!user ? (
            <div className="h-96 animate-pulse rounded-3xl bg-plum-50" />
          ) : (
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              {tab === "notifications" && <NotificationsTab settings={settings} update={setSettings} isAdmin={isAdmin} />}
              {tab === "security" && <SecurityTab settings={settings} update={setSettings} />}
              {tab === "preferences" && <PreferencesTab settings={settings} update={setSettings} onResetAll={resetAll} />}
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
