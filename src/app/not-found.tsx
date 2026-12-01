import type { Metadata } from "next";
import { ArrowLeft, LayoutDashboard } from "lucide-react";
import { Button, Logo } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="bg-grain relative grid flex-1 place-items-center overflow-hidden px-5 py-16">
      <div className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-[640px] max-w-full -translate-x-1/2 rounded-full bg-blush-200/60 blur-3xl" />
      <div className="relative max-w-md text-center">
        <Logo className="justify-center" />
        <p className="mt-10 font-display text-8xl text-gradient italic sm:text-9xl">404</p>
        <h1 className="mt-4 font-display text-3xl text-plum-900">This shade is out of stock</h1>
        <p className="mt-3 text-plum-500">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back somewhere beautiful.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">
            <ArrowLeft className="size-4" /> Back to home
          </Button>
          <Button href="/dashboard" variant="outline">
            <LayoutDashboard className="size-4" /> Go to dashboard
          </Button>
        </div>
      </div>
    </main>
  );
}
