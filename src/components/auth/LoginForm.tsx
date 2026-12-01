"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Input } from "@/components/ui";
import { login } from "@/lib/auth";

type FieldErrors = { email?: string; password?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn() {
    setFormError("");
    setLoading(true);
    const result = await login(email, password);
    if (!result.ok) {
      setFormError(result.error);
      setLoading(false);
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
    void signIn();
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
              className="grid size-8 cursor-pointer place-items-center rounded-lg text-plum-500 transition-colors hover:bg-plum-50 hover:text-plum-700"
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
          <span className="text-plum-500" title="Ask your Glowdesk admin to reset it">
            Forgot password?
          </span>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? (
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

    </div>
  );
}
