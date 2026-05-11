import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Bell } from "lucide-react";

export function PageHeader({ title, subtitle, back = true }: { title: string; subtitle?: string; back?: boolean }) {
  const router = useRouter();
  return (
    <div className="mb-5 flex items-center gap-3">
      {back && (
        <button
          onClick={() => router.history.back()}
          className="glass shadow-soft flex h-11 w-11 items-center justify-center rounded-full transition hover:scale-105"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
      )}
      <div className="flex-1">
        <h1 className="text-xl font-bold tracking-tight text-foreground">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      <Link
        to="/notifications"
        className="glass shadow-soft relative flex h-11 w-11 items-center justify-center rounded-full transition hover:scale-105"
      >
        <Bell className="h-5 w-5 text-foreground" />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-destructive" />
      </Link>
    </div>
  );
}
