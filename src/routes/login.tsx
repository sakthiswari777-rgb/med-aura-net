import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, Lock, Activity } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Mediverse AI" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen flex-col justify-center px-6 py-10">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-events/20 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="gradient-primary text-primary-foreground shadow-glow mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl animate-float">
            <Activity className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">Mediverse AI</h1>
          <p className="mt-1 text-sm text-muted-foreground">One Patient. One App. One Experience.</p>
        </div>

        <div className="glass shadow-elegant rounded-3xl p-6">
          <h2 className="mb-1 text-lg font-bold">Welcome back</h2>
          <p className="mb-5 text-xs text-muted-foreground">Login to your account</p>

          <div className="mb-3 flex items-center gap-3 rounded-2xl border border-border bg-background/60 px-4 py-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <input className="flex-1 bg-transparent text-sm focus:outline-none" placeholder="Email address" />
          </div>
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-border bg-background/60 px-4 py-3">
            <Lock className="h-4 w-4 text-muted-foreground" />
            <input type="password" className="flex-1 bg-transparent text-sm focus:outline-none" placeholder="Password" />
          </div>

          <button
            onClick={() => navigate({ to: "/" })}
            className="gradient-primary text-primary-foreground shadow-soft w-full rounded-2xl py-3 text-sm font-bold transition hover:scale-[1.01]"
          >
            Login
          </button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            New to Mediverse?{" "}
            <Link to="/signup" className="font-bold text-primary">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
