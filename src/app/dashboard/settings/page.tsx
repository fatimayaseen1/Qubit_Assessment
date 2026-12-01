import type { Metadata } from "next";
import { ComingSoon } from "@/components/dashboard/ComingSoon";
import { PageHeader } from "@/components/dashboard/PageHeader";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Notifications, security and workspace preferences." />
      <ComingSoon label="Settings" />
    </>
  );
}
