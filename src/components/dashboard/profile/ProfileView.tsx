"use client";

import { Check, Loader2, Lock, Mail, MapPin, Phone, Store, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useToast } from "@/components/ui/Toast";
import { memberStore } from "@/data/analytics";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { User } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { PageHeader } from "../PageHeader";

type ProfileExtras = { phone: string; location: string; bio: string };
type FormValues = ProfileExtras & { name: string };
type Errors = Partial<Record<keyof FormValues, string>>;

const EMPTY_EXTRAS: ProfileExtras = { phone: "", location: "", bio: "" };
const BIO_MAX = 280;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;

const permissions = [
  { label: "View brand overview & analytics", admin: true, user: true },
  { label: "Edit your own profile & settings", admin: true, user: true },
  { label: "Export revenue reports", admin: true, user: false },
  { label: "Invite, edit & remove users", admin: true, user: false },
  { label: "See every store & channel", admin: true, user: false },
];

function validate(v: FormValues): Errors {
  const errors: Errors = {};
  const name = v.name.trim();
  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 60) errors.name = "Name must be 60 characters or fewer.";
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) errors.phone = "Enter a valid phone number.";
  if (v.bio.length > BIO_MAX) errors.bio = `Keep your bio under ${BIO_MAX} characters.`;
  return errors;
}

function ProfileForm({ user }: { user: User }) {
  const { updateUser } = useAuth();
  const toast = useToast();
  const [extras, setExtras] = useLocalStorage<ProfileExtras>(`glowdesk:profile:${user.id}`, EMPTY_EXTRAS);

  const saved: FormValues = { name: user.name, ...extras };
  const [values, setValues] = useState<FormValues>(saved);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const dirty = (Object.keys(saved) as (keyof FormValues)[]).some((k) => values[k].trim() !== saved[k].trim());

  const set = (key: keyof FormValues, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    const name = values.name.trim().replace(/\s+/g, " ");
    if (name !== user.name) {
      const result = await updateUser({ name });
      if (!result.ok) {
        setSaving(false);
        toast({ tone: "error", title: "Couldn't save your profile", description: result.error });
        return;
      }
    }
    const next = { phone: values.phone.trim(), location: values.location.trim(), bio: values.bio.trim() };
    setExtras(next);
    setValues({ name, ...next });
    setSaving(false);
    toast({ title: "Profile updated", description: "Your changes are visible to your team." });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-plum-100 bg-ivory shadow-soft">
      <div className="border-b border-plum-100 px-5 py-4 sm:px-6">
        <h3 className="text-base font-semibold text-plum-900">Personal details</h3>
        <p className="mt-0.5 text-sm text-plum-500">This is how you appear across Glowdesk.</p>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
        <Input
          label="Full name"
          icon={<UserRound />}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          error={errors.name}
          autoComplete="name"
        />
        <Input
          label="Email"
          icon={<Mail />}
          value={user.email}
          readOnly
          disabled
          hint="Your sign-in email is managed by your workspace admin."
        />
        <Input
          label="Phone"
          type="tel"
          icon={<Phone />}
          placeholder="+33 6 12 34 56 78"
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          error={errors.phone}
          autoComplete="tel"
        />
        <Input
          label="Location"
          icon={<MapPin />}
          placeholder="Paris, France"
          value={values.location}
          onChange={(e) => set("location", e.target.value)}
          autoComplete="address-level2"
        />
        <Textarea
          label="Bio"
          containerClassName="sm:col-span-2"
          placeholder="A line about you, e.g. “Shade-obsessed store manager keeping our bestsellers on the shelf.”"
          value={values.bio}
          maxLength={BIO_MAX}
          onChange={(e) => set("bio", e.target.value)}
          error={errors.bio}
          hint="Shown on your team profile."
        />
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-plum-100 bg-cream/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className={cn("text-xs transition-opacity", dirty ? "text-amber-700 opacity-100" : "opacity-0")} aria-live="polite">
          {dirty ? "You have unsaved changes" : "Saved"}
        </p>
        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          <Button
            variant="outline"
            disabled={!dirty || saving}
            onClick={() => {
              setValues(saved);
              setErrors({});
            }}
          >
            Discard
          </Button>
          <Button type="submit" disabled={!dirty || saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </div>
    </form>
  );
}

export function ProfileView() {
  const { user, isAdmin } = useAuth();
  const [extras] = useLocalStorage<ProfileExtras>(`glowdesk:profile:${user?.id ?? "anon"}`, EMPTY_EXTRAS);

  return (
    <>
      <PageHeader title="Your profile" description="How you appear to your team across Glowdesk." />

      {!user ? (
        <div className="h-96 animate-pulse rounded-3xl bg-plum-50" />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
          <div className="min-w-0 space-y-6">
            {/* Identity card */}
            <section className="overflow-hidden rounded-3xl border border-plum-100 bg-ivory shadow-soft">
              <div className="relative h-28 bg-gradient-to-r from-blush-400 via-blush-600 to-plum-800 sm:h-32">
                <div className="bg-grain absolute inset-0 opacity-30" />
                <div className="absolute -top-10 right-10 size-40 rounded-full bg-champagne-300/40 blur-3xl" />
              </div>
              <div className="flex flex-col gap-4 px-5 pb-6 sm:flex-row sm:items-end sm:px-6">
                <Avatar name={user.name} size="xl" className="relative z-10 -mt-12 shadow-card ring-4 ring-ivory" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl text-plum-900">{user.name}</h3>
                    <Badge tone={isAdmin ? "blush" : "plum"}>{isAdmin ? "Admin" : "Member"}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-plum-500">
                    {user.title} · {user.email}
                  </p>
                  {extras.bio && <p className="mt-3 max-w-2xl text-sm text-plum-700">{extras.bio}</p>}
                </div>
              </div>
              <dl className="grid grid-cols-1 border-t border-plum-100 sm:grid-cols-3">
                {[
                  { icon: Store, label: "Store", value: isAdmin ? "All stores" : memberStore.name },
                  { icon: MapPin, label: "Location", value: extras.location || "Not set" },
                  { icon: Phone, label: "Phone", value: extras.phone || "Not set" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 border-plum-100 px-5 py-4 not-last:border-b sm:px-6 sm:not-last:border-r sm:not-last:border-b-0">
                    <span className="grid size-9 place-items-center rounded-xl bg-blush-50 text-blush-600">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-plum-400">{label}</dt>
                      <dd className="truncate text-sm font-medium text-plum-900">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </section>

            <ProfileForm key={user.id} user={user} />
          </div>

          {/* Access card */}
          <aside className="h-fit rounded-3xl border border-plum-100 bg-ivory p-5 shadow-soft sm:p-6 xl:sticky xl:top-28">
            <h3 className="text-base font-semibold text-plum-900">Your access</h3>
            <p className="mt-1 text-sm text-plum-500">
              You&apos;re signed in as {isAdmin ? "an admin" : "a member"}. {isAdmin ? "You have full access." : "Ask an admin to change your role."}
            </p>
            <ul className="mt-5 space-y-3">
              {permissions.map((p) => {
                const allowed = isAdmin ? p.admin : p.user;
                return (
                  <li key={p.label} className="flex items-start gap-3 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                        allowed ? "bg-emerald-50 text-emerald-700" : "bg-plum-50 text-plum-400",
                      )}
                    >
                      {allowed ? <Check className="size-3" strokeWidth={3} /> : <Lock className="size-3" />}
                    </span>
                    <span className={allowed ? "text-plum-800" : "text-plum-400"}>
                      {p.label}
                      <span className="sr-only">{allowed ? " (allowed)" : " (not available)"}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      )}
    </>
  );
}
