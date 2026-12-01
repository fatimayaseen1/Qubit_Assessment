import type { Metadata } from "next";
import { ComingSoon } from "@/components/dashboard/ComingSoon";
import { PageHeader } from "@/components/dashboard/PageHeader";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <>
      <PageHeader title="Brand overview" description="Revenue, orders and your best-selling shades at a glance." />
      <ComingSoon label="Overview" />
    </>
  );
}
