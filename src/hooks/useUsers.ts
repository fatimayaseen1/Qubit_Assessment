"use client";

import { useCallback } from "react";
import { seedUsers, type ManagedUser } from "@/data/users";
import { useLocalStorage } from "./useLocalStorage";

/**
 * Mock users API. Data persists in localStorage; every mutation is async with
 * simulated latency and server-style validation, so swapping in a real
 * backend later only means replacing the bodies of these functions.
 */

const STORAGE_KEY = "glowdesk:users";
const LATENCY = 450;

export type UserInput = Omit<ManagedUser, "id" | "joined">;

export type MutationResult = { ok: true; user?: ManagedUser } | { ok: false; error: string; field?: keyof UserInput };

const wait = () => new Promise((resolve) => setTimeout(resolve, LATENCY));

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function normalise(input: UserInput): UserInput {
  return { ...input, name: input.name.trim().replace(/\s+/g, " "), email: input.email.trim().toLowerCase() };
}

export function useUsers() {
  const [users, setUsers] = useLocalStorage<ManagedUser[]>(STORAGE_KEY, seedUsers);

  const emailTaken = useCallback(
    (email: string, exceptId?: string) => users.some((u) => u.email === email && u.id !== exceptId),
    [users],
  );

  const createUser = useCallback(
    async (input: UserInput): Promise<MutationResult> => {
      await wait();
      const data = normalise(input);
      if (emailTaken(data.email)) return { ok: false, field: "email", error: "A user with this email already exists." };
      const user: ManagedUser = { ...data, id: crypto.randomUUID(), joined: todayIso() };
      setUsers((list) => [user, ...list]);
      return { ok: true, user };
    },
    [emailTaken, setUsers],
  );

  const updateUser = useCallback(
    async (id: string, input: UserInput): Promise<MutationResult> => {
      await wait();
      const data = normalise(input);
      if (emailTaken(data.email, id)) return { ok: false, field: "email", error: "A user with this email already exists." };
      let updated: ManagedUser | undefined;
      setUsers((list) =>
        list.map((u) => {
          if (u.id !== id) return u;
          updated = { ...u, ...data };
          return updated;
        }),
      );
      return { ok: true, user: updated };
    },
    [emailTaken, setUsers],
  );

  const deleteUsers = useCallback(
    async (ids: string[]): Promise<MutationResult> => {
      await wait();
      const set = new Set(ids);
      setUsers((list) => list.filter((u) => !set.has(u.id)));
      return { ok: true };
    },
    [setUsers],
  );

  const resetUsers = useCallback(() => setUsers(seedUsers), [setUsers]);

  return { users, createUser, updateUser, deleteUsers, resetUsers };
}
