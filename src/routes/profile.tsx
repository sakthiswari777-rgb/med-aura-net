import { createFileRoute, Link } from "@tanstack/react-router";
import { Settings, Heart, FileText, Calendar, Globe, Moon, LogOut, ChevronRight, Award } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Mediverse AI" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <AppShell>
      <PageHeader title="Profile" back={false} />

      <div className="glass shadow-elegant mb-5 rounded-3xl p-6 text-center">
        <div className="gradient-primary mx-auto mb-3 flex h-24 w-24 items-center justify-center rounded-full text-3xl font-bold text-primary-foreground shadow-glow">
          AM
        </div>
        <h2 className="text-lg font-bold">Aarav Mehta</h2>
        <p className="text-xs text-muted-foreground">aarav.mehta@email.com • +91 98765 43210</p>
        <div className="mt-4 flex justify-center gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold text-secondary-foreground">Age 28</span>
          <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold text-secondary-foreground">Blood O+</span>
          <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold text-secondary-foreground">Male</span>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-3">
        <StatCard icon={Calendar} value="12" label="Visits" />
        <StatCard icon={FileText} value="34" label="Reports" />
        <StatCard icon={Award} value="3x" label="Donor" />
      </div>

      <div className="glass shadow-soft mb-5 overflow-hidden rounded-3xl">
        <Row icon={Heart} label="Health Records" />
        <Row icon={FileText} label="My Reports" to="/reports" />
        <Row icon={Calendar} label="My Appointments" />
        <Row icon={Globe} label="Language" value="English" />
        <Row icon={Moon} label="Dark Mode" value="Off" />
        <Row icon={Settings} label="Settings" />
      </div>

      <button className="glass shadow-soft flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold text-destructive">
        <LogOut className="h-4 w-4" /> Log Out
      </button>
    </AppShell>
  );
}

function StatCard({ icon: Icon, value, label }: { icon: React.ComponentType<{ className?: string }>; value: string; label: string }) {
  return (
    <div className="glass shadow-soft rounded-2xl p-3 text-center">
      <Icon className="mx-auto mb-1 h-5 w-5 text-primary" />
      <p className="text-base font-black">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
  );
}

function Row({ icon: Icon, label, value, to }: { icon: React.ComponentType<{ className?: string }>; label: string; value?: string; to?: string }) {
  const content = (
    <div className="flex items-center gap-3 border-b border-border/50 px-4 py-4 last:border-0 transition hover:bg-secondary/40">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <span className="flex-1 text-sm font-medium">{label}</span>
      {value && <span className="text-xs text-muted-foreground">{value}</span>}
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </div>
  );
  return to ? <Link to={to}>{content}</Link> : <button className="w-full text-left">{content}</button>;
}
