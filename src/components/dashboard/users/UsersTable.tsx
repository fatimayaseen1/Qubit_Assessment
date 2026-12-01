"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpDown, Pencil, Store, Trash2 } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { userRoles, type ManagedUser, type UserRole, type UserStatus } from "@/data/users";
import { cn } from "@/lib/utils";

export type SortKey = "name" | "role" | "store" | "joined";
export type Sort = { key: SortKey; dir: "asc" | "desc" };

const roleTone: Record<UserRole, BadgeTone> = { admin: "blush", manager: "champagne", member: "plum" };
const statusTone: Record<UserStatus, BadgeTone> = { active: "success", invited: "neutral", suspended: "danger" };
const statusLabel: Record<UserStatus, string> = { active: "Active", invited: "Invited", suspended: "Suspended" };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Locale-independent date (same output on server and client). */
export function formatJoined(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

const roleLabel = (role: UserRole) => userRoles.find((r) => r.value === role)?.label ?? role;

type UsersTableProps = {
  users: ManagedUser[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  onToggleAll: (checked: boolean) => void;
  sort: Sort;
  onSort: (key: SortKey) => void;
  onEdit: (user: ManagedUser) => void;
  onDelete: (user: ManagedUser) => void;
  highlightId: string | null;
};

function SortHeader({ label, sortKey, sort, onSort, className }: { label: string; sortKey: SortKey; sort: Sort; onSort: (k: SortKey) => void; className?: string }) {
  const active = sort.key === sortKey;
  const Icon = !active ? ArrowUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
  return (
    <th
      scope="col"
      className={cn("px-3 py-3 font-medium", className)}
      aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 rounded-md transition-colors hover:text-plum-900",
          active && "text-plum-900",
        )}
      >
        {label}
        <Icon className={cn("size-3.5", !active && "opacity-50")} />
      </button>
    </th>
  );
}

function Checkbox({ checked, onChange, label, indeterminate }: { checked: boolean; onChange: (v: boolean) => void; label: string; indeterminate?: boolean }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      ref={(el) => {
        if (el) el.indeterminate = Boolean(indeterminate);
      }}
      onChange={(e) => onChange(e.target.checked)}
      aria-label={label}
      className="size-4 cursor-pointer rounded accent-blush-500"
    />
  );
}

function RowActions({ user, onEdit, onDelete }: { user: ManagedUser; onEdit: (u: ManagedUser) => void; onDelete: (u: ManagedUser) => void }) {
  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={() => onEdit(user)}
        className="grid size-9 cursor-pointer place-items-center rounded-xl text-plum-500 transition-colors hover:bg-blush-50 hover:text-blush-700"
        aria-label={`Edit ${user.name}`}
        title="Edit"
      >
        <Pencil className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => onDelete(user)}
        className="grid size-9 cursor-pointer place-items-center rounded-xl text-plum-500 transition-colors hover:bg-red-50 hover:text-red-600"
        aria-label={`Delete ${user.name}`}
        title="Delete"
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  );
}

export function UsersTable({ users, selected, onToggle, onToggleAll, sort, onSort, onEdit, onDelete, highlightId }: UsersTableProps) {
  const allChecked = users.length > 0 && users.every((u) => selected.has(u.id));
  const someChecked = users.some((u) => selected.has(u.id));

  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-plum-100 text-left text-xs text-plum-500">
              <th scope="col" className="w-12 py-3 pl-5">
                <Checkbox
                  checked={allChecked}
                  indeterminate={!allChecked && someChecked}
                  onChange={onToggleAll}
                  label="Select all users on this page"
                />
              </th>
              <SortHeader label="User" sortKey="name" sort={sort} onSort={onSort} />
              <SortHeader label="Role" sortKey="role" sort={sort} onSort={onSort} />
              <SortHeader label="Store" sortKey="store" sort={sort} onSort={onSort} className="hidden lg:table-cell" />
              <th scope="col" className="px-3 py-3 font-medium">
                Status
              </th>
              <SortHeader label="Joined" sortKey="joined" sort={sort} onSort={onSort} className="hidden xl:table-cell" />
              <th scope="col" className="py-3 pr-5 text-right font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {users.map((user) => (
                <motion.tr
                  key={user.id}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "border-b border-plum-50 transition-colors duration-500 last:border-0 hover:bg-cream/70",
                    selected.has(user.id) && "bg-blush-50/50",
                    highlightId === user.id && "bg-emerald-50/70",
                  )}
                >
                  <td className="py-3 pl-5">
                    <Checkbox checked={selected.has(user.id)} onChange={() => onToggle(user.id)} label={`Select ${user.name}`} />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-plum-900">{user.name}</p>
                        <p className="truncate text-xs text-plum-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <Badge tone={roleTone[user.role]}>{roleLabel(user.role)}</Badge>
                  </td>
                  <td className="hidden px-3 py-3 text-plum-700 lg:table-cell">{user.store}</td>
                  <td className="px-3 py-3">
                    <Badge tone={statusTone[user.status]} dot>
                      {statusLabel[user.status]}
                    </Badge>
                  </td>
                  <td className="hidden px-3 py-3 text-plum-600 tabular-nums xl:table-cell">{formatJoined(user.joined)}</td>
                  <td className="py-3 pr-5">
                    <RowActions user={user} onEdit={onEdit} onDelete={onDelete} />
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="divide-y divide-plum-50 md:hidden">
        <AnimatePresence initial={false}>
          {users.map((user) => (
            <motion.li
              key={user.id}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={cn(
                "flex gap-3 px-4 py-4 transition-colors duration-500",
                selected.has(user.id) && "bg-blush-50/50",
                highlightId === user.id && "bg-emerald-50/70",
              )}
            >
              <div className="pt-2.5">
                <Checkbox checked={selected.has(user.id)} onChange={() => onToggle(user.id)} label={`Select ${user.name}`} />
              </div>
              <Avatar name={user.name} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-plum-900">{user.name}</p>
                <p className="truncate text-xs text-plum-500">{user.email}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Badge tone={roleTone[user.role]}>{roleLabel(user.role)}</Badge>
                  <Badge tone={statusTone[user.status]} dot>
                    {statusLabel[user.status]}
                  </Badge>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-plum-400">
                  <Store className="size-3.5" /> {user.store} · Joined {formatJoined(user.joined)}
                </p>
              </div>
              <div className="-mr-2">
                <RowActions user={user} onEdit={onEdit} onDelete={onDelete} />
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
