import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SignOut from "@/components/sign-out";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <main className="min-h-screen bg-muted/40 p-6">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border bg-card p-8 shadow-sm">
          <h1 className="text-3xl font-bold">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-2 text-muted-foreground">
            You have successfully authenticated.
          </p>

          <div className="my-6 space-y-3 rounded-lg bg-muted p-4">
            <p>
              <strong>Name:</strong> {session.user.name}
            </p>

            <p>
              <strong>Email:</strong> {session.user.email}
            </p>

            <p className="break-all">
              <strong>User ID:</strong> {session.user.id}
            </p>
          </div>

          <SignOut />
        </div>
      </div>
    </main>
  );
}