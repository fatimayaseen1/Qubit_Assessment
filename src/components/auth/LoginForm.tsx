"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, Crown, Eye, EyeOff, Loader2, Lock, Mail, UserRound } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Input } from "@/components/ui";
import { demoLogin, login, type AuthResult } from "@/lib/auth";
import type { Role } from "@/lib/session";
import { cn } from "@/lib/utils";

type FieldErrors = { email?: string; password?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const demoOptions: { role: Role; label: string; title: string; access: string }[] = [
  { role: "admin", label: "Admin", title: "Brand Owner", access: "Full access" },
  { role: "user", label: "Member", title: "Store Manager", access: "Limited access" },
];

/** Only allow redirects back into the dashboard. */
function getRedirectTarget() {
  const from = new URLSearchParams(window.location.search).get("from");
  return from && from.startsWith("/dashboard") ? from : "/dashboard";
}

function validate(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {};
  if (!email.trim()) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(email.trim())) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Password is required.";
  return errors;
}

export function LoginForm({ demoEnabled }: { demoEnabled: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [loadingAs, setLoadingAs] = useState<string | null>(null);

  const loading = loadingAs !== null;

  async function finish(source: string, attempt: () => Promise<AuthResult>) {
    setFormError("");
    setLoadingAs(source);
    const result = await attempt();
    if (!result.ok) {
      setFormError(result.error);
      setLoadingAs(null);
      return;
    }
    // Full navigation: the server sees the new cookie, and the dashboard opens at the top.
    window.location.assign(getRedirectTarget());
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errors = validate(email, password);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    void finish("form", () => login(email, password));
  }

  function signInAs(role: Role) {
    setFieldErrors({});
    void finish(role, () => demoLogin(role));
  }

  return (
    <div>
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-plum-500 transition-colors hover:text-plum-900"
      >
        <ArrowLeft className="size-4" /> Back to home
      </Link>

      <h2 className="font-display text-4xl text-plum-900">Welcome back</h2>
      <p className="mt-2 text-plum-500">Log in to manage your products, shades and sales.</p>

      <AnimatePresence>
        {formError && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto", x: [0, -8, 8, -4, 4, 0] }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              {formError}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@brand.com"
          icon={<Mail />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          disabled={loading}
        />
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="••••••••"
          icon={<Lock />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          disabled={loading}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="grid size-8 cursor-pointer place-items-center rounded-lg text-plum-400 transition-colors hover:bg-plum-50 hover:text-plum-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          }
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-plum-600">
            <input type="checkbox" defaultChecked className="size-4 rounded accent-blush-500" />
            Remember me
          </label>
          <span className="text-plum-400" title="Ask your Glowdesk admin to reset it">
            Forgot password?
          </span>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loadingAs === "form" ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Signing in…
            </>
          ) : (
            <>
              Log in <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </form>

      {demoEnabled && (
        <div className="mt-10">
          <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-plum-400 uppercase">
            <span className="h-px flex-1 bg-plum-100" />
            One-click demo
            <span className="h-px flex-1 bg-plum-100" />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {demoOptions.map((option) => {
              const isAdmin = option.role === "admin";
              const Icon = isAdmin ? Crown : UserRound;
              return (
                <button
                  key={option.role}
                  type="button"
                  onClick={() => signInAs(option.role)}
                  disabled={loading}
                  className={cn(
                    "group flex cursor-pointer flex-col justify-start rounded-2xl border bg-ivory p-4 text-left transition-all duration-300",
                    "hover:-translate-y-0.5 hover:shadow-card disabled:pointer-events-none disabled:opacity-60",
                    isAdmin ? "border-blush-200 hover:border-blush-300" : "border-plum-100 hover:border-plum-300",
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        "grid size-9 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                        isAdmin ? "bg-blush-100 text-blush-600" : "bg-plum-100 text-plum-600",
                      )}
                    >
                      {loadingAs === option.role ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Icon className="size-4" />
                      )}
                    </span>
                    <ArrowRight className="size-4 text-plum-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-plum-600" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-plum-900">Continue as {option.label}</p>
                  <p className="text-xs text-plum-500">
                    {option.title} · {option.access}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
