"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw, Search, SearchX, Trash2, UserPlus, Users, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import { stores, userRoles, userStatuses, type ManagedUser, type UserRole, type UserStatus } from "@/data/users";
import { useUsers, type UserInput } from "@/hooks/useUsers";
import { cn } from "@/lib/utils";
import { PageHeader } from "../PageHeader";
import { DeleteUsersDialog } from "./DeleteUsersDialog";
import { UserFormModal } from "./UserFormModal";
import { UsersTable, type Sort, type SortKey } from "./UsersTable";

const PAGE_SIZE = 8;
const ROLE_ORDER: Record<UserRole, number> = { admin: 0, manager: 1, member: 2 };

type Filters = { query: string; role: UserRole | ""; status: UserStatus | ""; store: string };
const noFilters: Filters = { query: "", role: "", status: "", store: "" };

function compare(a: ManagedUser, b: ManagedUser, key: SortKey) {
  if (key === "role") return ROLE_ORDER[a.role] - ROLE_ORDER[b.role];
  if (key === "joined") return a.joined.localeCompare(b.joined);
  return a[key].localeCompare(b[key]);
}

export function UsersView() {
  const toast = useToast();
  const { users, createUser, updateUser, deleteUsers, resetUsers } = useUsers();

  const [filters, setFilters] = useState<Filters>(noFilters);
  const [sort, setSort] = useState<Sort>({ key: "joined", dir: "desc" });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [highlightId, setHighlightId] = useState<string | null>(null);

  // Dialog state is kept separate from "open" so content doesn't change while a dialog animates out.
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ManagedUser | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTargets, setDeleteTargets] = useState<ManagedUser[]>([]);

  const updateFilters = (patch: Partial<Filters>) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  };
  const hasFilters = filters.query !== "" || filters.role !== "" || filters.status !== "" || filters.store !== "";

  const counts = useMemo(
    () => ({
      all: users.length,
      active: users.filter((u) => u.status === "active").length,
      invited: users.filter((u) => u.status === "invited").length,
      suspended: users.filter((u) => u.status === "suspended").length,
    }),
    [users],
  );

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return users
      .filter(
        (u) =>
          (!q || u.name.toLowerCase().includes(q) || u.email.includes(q)) &&
          (!filters.role || u.role === filters.role) &&
          (!filters.status || u.status === filters.status) &&
          (!filters.store || u.store === filters.store),
      )
      .sort((a, b) => compare(a, b, sort.key) * (sort.dir === "asc" ? 1 : -1));
  }, [users, filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageUsers = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const selectedUsers = users.filter((u) => selected.has(u.id));

  const flash = useCallback((id: string) => {
    setHighlightId(id);
    window.setTimeout(() => setHighlightId((current) => (current === id ? null : current)), 1600);
  }, []);

  /* ── Handlers ── */

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(user: ManagedUser) {
    setEditing(user);
    setFormOpen(true);
  }

  function askDelete(targets: ManagedUser[]) {
    setDeleteTargets(targets);
    setDeleteOpen(true);
  }

  async function handleSubmit(values: UserInput) {
    const result = editing ? await updateUser(editing.id, values) : await createUser(values);
    if (result.ok) {
      setFormOpen(false);
      if (result.user) {
        flash(result.user.id);
        if (!editing) {
          // Show the new user: clear filters and jump to the newest-first view.
          setFilters(noFilters);
          setSort({ key: "joined", dir: "desc" });
          setPage(1);
        }
      }
      toast({
        title: editing ? "Changes saved" : "User added",
        description: editing ? `${values.name}'s details were updated.` : `${values.name} was invited to Glowdesk.`,
      });
    }
    return result;
  }

  async function handleDelete() {
    const ids = deleteTargets.map((u) => u.id);
    await deleteUsers(ids);
    setSelected((set) => {
      const next = new Set(set);
      ids.forEach((id) => next.delete(id));
      return next;
    });
    setDeleteOpen(false);
    toast({
      title: ids.length === 1 ? "User deleted" : `${ids.length} users deleted`,
      description: ids.length === 1 ? `${deleteTargets[0].name} no longer has access.` : "Their access has been removed.",
    });
  }

  function toggle(id: string) {
    setSelected((set) => {
      const next = new Set(set);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll(checked: boolean) {
    setSelected((set) => {
      const next = new Set(set);
      pageUsers.forEach((u) => (checked ? next.add(u.id) : next.delete(u.id)));
      return next;
    });
  }

  function handleSort(key: SortKey) {
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "joined" ? "desc" : "asc" }));
    setPage(1);
  }

  const summary: { key: UserStatus | ""; label: string; value: number; dot: string }[] = [
    { key: "", label: "All users", value: counts.all, dot: "bg-plum-400" },
    { key: "active", label: "Active", value: counts.active, dot: "bg-emerald-500" },
    { key: "invited", label: "Invited", value: counts.invited, dot: "bg-plum-300" },
    { key: "suspended", label: "Suspended", value: counts.suspended, dot: "bg-red-500" },
  ];

  const from = filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const to = Math.min(currentPage * PAGE_SIZE, filtered.length);

  return (
    <>
      <PageHeader
        title="User management"
        description="Invite, edit and manage everyone on your Glowdesk workspace."
        actions={
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                resetUsers();
                setSelected(new Set());
                updateFilters(noFilters);
                toast({ tone: "info", title: "Demo data restored", description: "The original 22 users are back." });
              }}
            >
              <RotateCcw className="size-4" /> Reset demo data
            </Button>
            <Button onClick={openCreate}>
              <UserPlus className="size-4" /> Add user
            </Button>
          </>
        }
      />

      {/* Status summary (doubles as a quick status filter) */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {summary.map((item) => {
          const active = filters.status === item.key;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => updateFilters({ status: item.key })}
              aria-pressed={active}
              className={cn(
                "cursor-pointer rounded-2xl border bg-ivory p-4 text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5",
                active ? "border-blush-300 ring-4 ring-blush-100" : "border-plum-100 hover:border-plum-200",
              )}
            >
              <span className="flex items-center gap-2 text-sm text-plum-500">
                <span className={cn("size-2 rounded-full", item.dot)} />
                {item.label}
              </span>
              <span className="mt-2 block text-2xl font-semibold text-plum-900">{item.value}</span>
            </button>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-3xl border border-plum-100 bg-ivory shadow-soft" aria-label="Users">
        {/* Toolbar: search + filters */}
        <div className="flex flex-col gap-3 border-b border-plum-100 p-4 sm:p-5 xl:flex-row xl:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-plum-400" />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => updateFilters({ query: e.target.value })}
              placeholder="Search by name or email…"
              aria-label="Search users"
              className="h-11 w-full rounded-xl border border-plum-200 bg-ivory pr-10 pl-10 text-sm text-plum-900 transition-all placeholder:text-plum-300 hover:border-plum-300 focus:border-blush-400 focus:ring-4 focus:ring-blush-100 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {filters.query && (
              <button
                type="button"
                onClick={() => updateFilters({ query: "" })}
                className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-lg text-plum-400 hover:bg-plum-50 hover:text-plum-700"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:w-[560px]">
            <Select
              label="Role"
              hideLabel
              placeholder="All roles"
              options={userRoles}
              value={filters.role}
              onChange={(e) => updateFilters({ role: e.target.value as Filters["role"] })}
            />
            <Select
              label="Status"
              hideLabel
              placeholder="All statuses"
              options={userStatuses}
              value={filters.status}
              onChange={(e) => updateFilters({ status: e.target.value as Filters["status"] })}
            />
            <Select
              label="Store"
              hideLabel
              placeholder="All stores"
              options={stores.map((s) => ({ value: s, label: s }))}
              value={filters.store}
              onChange={(e) => updateFilters({ store: e.target.value })}
              containerClassName="col-span-2 sm:col-span-1"
            />
          </div>
        </div>

        {/* Result line / bulk actions */}
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-5">
          <AnimatePresence mode="wait" initial={false}>
            {selected.size > 0 ? (
              <motion.div
                key="bulk"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="flex flex-wrap items-center gap-2"
              >
                <span className="text-sm font-medium text-plum-900">{selected.size} selected</span>
                <Button variant="danger" size="sm" onClick={() => askDelete(selectedUsers)}>
                  <Trash2 className="size-4" /> Delete selected
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
                  Clear selection
                </Button>
              </motion.div>
            ) : (
              <motion.p
                key="count"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="text-sm text-plum-500"
                aria-live="polite"
              >
                {filtered.length === users.length
                  ? `${users.length} users`
                  : `${filtered.length} of ${users.length} users match`}
              </motion.p>
            )}
          </AnimatePresence>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={() => updateFilters(noFilters)}>
              <X className="size-4" /> Clear filters
            </Button>
          )}
        </div>

        {/* Table / empty states */}
        {users.length === 0 ? (
          <div className="grid place-items-center px-6 py-16 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-blush-100 text-blush-600">
              <Users className="size-6" />
            </span>
            <p className="mt-4 font-medium text-plum-900">No users yet</p>
            <p className="mt-1 text-sm text-plum-500">Invite your first team member to get started.</p>
            <Button className="mt-5" onClick={openCreate}>
              <UserPlus className="size-4" /> Add user
            </Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="grid place-items-center px-6 py-16 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-plum-100 text-plum-500">
              <SearchX className="size-6" />
            </span>
            <p className="mt-4 font-medium text-plum-900">No users match your filters</p>
            <p className="mt-1 text-sm text-plum-500">Try a different name, or clear the filters.</p>
            <Button variant="outline" className="mt-5" onClick={() => updateFilters(noFilters)}>
              Clear filters
            </Button>
          </div>
        ) : (
          <UsersTable
            users={pageUsers}
            selected={selected}
            onToggle={toggle}
            onToggleAll={toggleAll}
            sort={sort}
            onSort={handleSort}
            onEdit={openEdit}
            onDelete={(u) => askDelete([u])}
            highlightId={highlightId}
          />
        )}

        {/* Pagination */}
        {filtered.length > 0 && (
          <nav
            className="flex flex-col items-center justify-between gap-3 border-t border-plum-100 px-4 py-4 sm:flex-row sm:px-5"
            aria-label="Pagination"
          >
            <p className="text-sm text-plum-500">
              Showing <span className="font-medium text-plum-900">{from}</span>–
              <span className="font-medium text-plum-900">{to}</span> of{" "}
              <span className="font-medium text-plum-900">{filtered.length}</span>
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="grid size-9 cursor-pointer place-items-center rounded-xl text-plum-600 transition-colors hover:bg-plum-50 disabled:cursor-default disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft className="size-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  aria-current={n === currentPage ? "page" : undefined}
                  className={cn(
                    "grid size-9 cursor-pointer place-items-center rounded-xl text-sm font-medium transition-colors",
                    n === currentPage ? "bg-plum-900 text-ivory" : "text-plum-600 hover:bg-plum-50",
                  )}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="grid size-9 cursor-pointer place-items-center rounded-xl text-plum-600 transition-colors hover:bg-plum-50 disabled:cursor-default disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </nav>
        )}
      </section>

      <UserFormModal open={formOpen} user={editing} onClose={() => setFormOpen(false)} onSubmit={handleSubmit} />
      <DeleteUsersDialog
        open={deleteOpen}
        users={deleteTargets}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </>
  );
}
