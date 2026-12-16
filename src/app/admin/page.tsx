import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin/auth";
import { adminConfig } from "@/lib/admin/session";
import { LoginForm } from "./login-form";

export default function AdminLoginPage() {
  if (isAdmin()) redirect("/admin/leads");
  const configured = adminConfig() !== null;

  return (
    <div className="mx-auto max-w-sm px-4">
      <div className="rounded-3xl border border-border bg-background p-8 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Instastrategix</p>
        <h1 className="mt-2 font-display text-2xl font-semibold">Admin sign in</h1>
        {configured ? (
          <LoginForm />
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Admin is not set up yet. Add <code>ADMIN_PASSWORD</code> (8+ characters) and{" "}
            <code>ADMIN_SESSION_SECRET</code> (32+ random characters) to the environment, then redeploy.
          </p>
        )}
      </div>
    </div>
  );
}
