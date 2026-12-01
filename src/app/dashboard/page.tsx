"use client";

import { LogOut } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Badge, Button, Card, Logo } from "@/components/ui";

/**
 * Temporary signed-in page to verify the auth flow.
 * Replaced by the dashboard shell + overview in Steps 4–5.
 */
export default function DashboardPage() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <main className="bg-grain grid flex-1 place-items-center p-6">
      <Card className="w-full max-w-md text-center">
        <Logo className="justify-center" />
        <h1 className="mt-6 font-display text-3xl text-plum-900">
          {user ? `Hi, ${user.name.split(" ")[0]}` : "Loading…"}
        </h1>
        {user && (
          <>
            <p className="mt-2 text-sm text-plum-500">{user.email}</p>
            <Badge tone={isAdmin ? "blush" : "plum"} className="mt-4">
              {isAdmin ? "Admin" : "Member"} · {user.title}
            </Badge>
          </>
        )}
        <Button variant="outline" className="mt-8 w-full" onClick={() => void logout()}>
          <LogOut className="size-4" /> Log out
        </Button>
      </Card>
    </main>
  );
}
