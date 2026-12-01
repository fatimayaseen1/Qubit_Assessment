import type { Metadata } from "next";
import { ComingSoon } from "@/components/dashboard/ComingSoon";
import { PageHeader } from "@/components/dashboard/PageHeader";

export const metadata: Metadata = { title: "Users" };

export default function UsersPage() {
  return (
    <>
      <PageHeader title="User management" description="Invite, edit and manage everyone on your Glowdesk workspace." />
      <ComingSoon label="User management" />
    </>
  );
}
