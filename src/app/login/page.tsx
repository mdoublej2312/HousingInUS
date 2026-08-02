import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata = {
  title: "Log in",
};

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect("/profile");

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl font-bold">Log in</h1>
      <p className="mt-2 text-sm text-muted">
        Sign in to post listings and send on-site messages.
      </p>
      <div className="mt-8 rounded-xl border border-border bg-card p-6">
        <AuthForm mode="login" />
      </div>
      <p className="mt-4 text-center text-sm text-muted">
        <Link href="/" className="text-primary hover:underline">
          Back to home
        </Link>
      </p>
    </div>
  );
}
