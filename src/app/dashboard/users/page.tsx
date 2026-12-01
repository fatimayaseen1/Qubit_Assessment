import type { Metadata } from "next";
import { UsersView } from "@/components/dashboard/users/UsersView";

export const metadata: Metadata = { title: "Users" };

export default function UsersPage() {
  return <UsersView />;
}
