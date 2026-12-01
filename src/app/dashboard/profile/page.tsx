import type { Metadata } from "next";
import { ComingSoon } from "@/components/dashboard/ComingSoon";
import { PageHeader } from "@/components/dashboard/PageHeader";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <>
      <PageHeader title="Your profile" description="How you appear to your team across Glowdesk." />
      <ComingSoon label="Profile" />
    </>
  );
}
