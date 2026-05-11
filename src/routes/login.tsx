import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, Lock, Activity, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Mediverse AI" }] }),
  component: LoginPage,
});

// Validation schema — keeps inputs safe & bounded
const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(6, "Password must be at least 6 characters").max(128),
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.issues.forEach((i) => {
        const k = i.path[0] as "email" | "password";
        fieldErrors[k] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    // Mock sign-in — replace with real auth call when backend is connected
    setTimeout(() => navigate({ to: "/" }), 500);
  };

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

        <form onSubmit={handleSubmit} noValidate className="glass shadow-elegant rounded-3xl p-6">
          <h2 className="mb-1 text-lg font-bold">Welcome back</h2>
          <p className="mb-5 text-xs text-muted-foreground">Sign in to your account</p>

          {/* Email */}
          <label htmlFor="email" className="mb-1 block text-xs font-semibold text-foreground/80">
            Email address
          </label>
          <div
            className={`mb-1 flex items-center gap-3 rounded-2xl border bg-background/60 px-4 py-3 transition ${
              errors.email ? "border-destructive" : "border-border focus-within:border-primary"
            }`}
          >
            <Mail className="h-4 w-4 text-muted-foreground" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent text-sm focus:outline-none"
              placeholder="you@example.com"
            />
          </div>
          {errors.email && <p className="mb-2 text-xs text-destructive">{errors.email}</p>}

          {/* Password */}
          <label htmlFor="password" className="mb-1 mt-3 block text-xs font-semibold text-foreground/80">
            Password
          </label>
          <div
            className={`mb-1 flex items-center gap-3 rounded-2xl border bg-background/60 px-4 py-3 transition ${
              errors.password ? "border-destructive" : "border-border focus-within:border-primary"
            }`}
          >
            <Lock className="h-4 w-4 text-muted-foreground" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 bg-transparent text-sm focus:outline-none"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="text-muted-foreground transition hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="mb-2 text-xs text-destructive">{errors.password}</p>}

          <div className="mt-3 flex justify-end">
            <button type="button" className="text-xs font-semibold text-primary hover:underline">
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="gradient-primary text-primary-foreground shadow-soft mt-4 w-full rounded-2xl py-3 text-sm font-bold transition hover:scale-[1.01] disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            New to Mediverse?{" "}
            <Link to="/signup" className="font-bold text-primary">
              Create account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
