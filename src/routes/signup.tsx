import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, Lock, User, Phone, Activity } from "lucide-react";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up — Mediverse AI" }] }),
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen flex-col justify-center px-6 py-10">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-events/20 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-sm">
        <div className="mb-6 text-center">
          <div className="gradient-primary text-primary-foreground shadow-glow mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl">
            <Activity className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-black">Create your account</h1>
          <p className="mt-1 text-xs text-muted-foreground">Join the intelligent healthcare ecosystem</p>
        </div>

        <div className="glass shadow-elegant space-y-3 rounded-3xl p-6">
          <Field icon={User} placeholder="Full name" />
          <Field icon={Mail} placeholder="Email address" />
          <Field icon={Phone} placeholder="Phone number" />
          <Field icon={Lock} placeholder="Password" type="password" />

          <button
            onClick={() => navigate({ to: "/" })}
            className="gradient-primary text-primary-foreground shadow-soft w-full rounded-2xl py-3 text-sm font-bold transition hover:scale-[1.01]"
          >
            Create Account
          </button>

          <p className="pt-2 text-center text-xs text-muted-foreground">
            Have an account?{" "}
            <Link to="/login" className="font-bold text-primary">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, placeholder, type = "text" }: { icon: React.ComponentType<{ className?: string }>; placeholder: string; type?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 px-4 py-3">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <input type={type} placeholder={placeholder} className="flex-1 bg-transparent text-sm focus:outline-none" />
    </div>
  );
}
