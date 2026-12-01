"use client";

import { Loader2, Mail, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { stores, userRoles, userStatuses, type ManagedUser } from "@/data/users";
import type { MutationResult, UserInput } from "@/hooks/useUsers";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<keyof UserInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORM_ID = "user-form";

function validate(values: UserInput): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 60) errors.name = "Name must be 60 characters or fewer.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.store) errors.store = "Choose a store.";
  return errors;
}

const emptyUser: UserInput = { name: "", email: "", role: "member", status: "invited", store: "" };

function UserForm({
  user,
  onSubmit,
  onSavingChange,
}: {
  user: ManagedUser | null;
  onSubmit: (values: UserInput) => Promise<MutationResult>;
  onSavingChange: (saving: boolean) => void;
}) {
  const [values, setValues] = useState<UserInput>(() =>
    user ? { name: user.name, email: user.email, role: user.role, status: user.status, store: user.store } : emptyUser,
  );
  const [errors, setErrors] = useState<Errors>({});

  const set = <K extends keyof UserInput>(key: K, value: UserInput[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSavingChange(true);
    const result = await onSubmit(values);
    onSavingChange(false);
    if (!result.ok) setErrors({ [result.field ?? "name"]: result.error });
  }

  return (
    <form id={FORM_ID} onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input
        label="Full name"
        placeholder="e.g. Amara Okafor"
        icon={<UserRound />}
        value={values.name}
        onChange={(e) => set("name", e.target.value)}
        error={errors.name}
        autoComplete="off"
      />
      <Input
        label="Email"
        type="email"
        placeholder="name@brand.com"
        icon={<Mail />}
        value={values.email}
        onChange={(e) => set("email", e.target.value)}
        error={errors.email}
        autoComplete="off"
      />

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-plum-800">Role</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {userRoles.map((role) => {
            const checked = values.role === role.value;
            return (
              <label
                key={role.value}
                className={cn(
                  "cursor-pointer rounded-xl border p-3 transition-all duration-200",
                  checked
                    ? "border-blush-400 bg-blush-50 ring-4 ring-blush-100"
                    : "border-plum-200 hover:border-plum-300 hover:bg-cream",
                )}
              >
                <input
                  type="radio"
                  name="role"
                  value={role.value}
                  checked={checked}
                  onChange={() => set("role", role.value)}
                  className="sr-only"
                />
                <span className="block text-sm font-medium text-plum-900">{role.label}</span>
                <span className="mt-0.5 block text-xs leading-snug text-plum-500">{role.description}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Store"
          placeholder="Choose a store"
          options={stores.map((s) => ({ value: s, label: s }))}
          value={values.store}
          onChange={(e) => set("store", e.target.value)}
          error={errors.store}
        />
        <Select
          label="Status"
          options={userStatuses}
          value={values.status}
          onChange={(e) => set("status", e.target.value as UserInput["status"])}
        />
      </div>
    </form>
  );
}

type UserFormModalProps = {
  open: boolean;
  user: ManagedUser | null;
  onClose: () => void;
  onSubmit: (values: UserInput) => Promise<MutationResult>;
};

export function UserFormModal({ open, user, onClose, onSubmit }: UserFormModalProps) {
  const [saving, setSaving] = useState(false);
  const editing = user !== null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      busy={saving}
      title={editing ? "Edit user" : "Add a new user"}
      description={editing ? `Update ${user.name}'s details and access.` : "They'll get an invite to join your Glowdesk workspace."}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form={FORM_ID} disabled={saving}>
            {saving && <Loader2 className="size-4 animate-spin" />}
            {editing ? (saving ? "Saving…" : "Save changes") : saving ? "Adding…" : "Add user"}
          </Button>
        </>
      }
    >
      {/* Keyed so the form resets whenever a different user (or "new") opens. */}
      <UserForm key={user?.id ?? "new"} user={user} onSubmit={onSubmit} onSavingChange={setSaving} />
    </Modal>
  );
}
