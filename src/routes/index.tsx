import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Bell, Activity, Heart, Droplet, Calendar, Sparkles, AlertCircle, ChevronRight, Stethoscope, FileText, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { doctors, events, bloodBanks } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mediverse AI — Intelligent Unified Healthcare Ecosystem" },
      { name: "description", content: "One Patient. One App. One Intelligent Healthcare Experience. Book doctors, manage reports, find blood and join medical events." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppShell>
      {/* Greeting */}
      <header className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground">Good morning 👋</p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Aarav Mehta</h1>
        </div>
        <Link to="/notifications" className="glass shadow-soft relative flex h-12 w-12 items-center justify-center rounded-full">
          <Bell className="h-5 w-5" />
          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-destructive" />
        </Link>
      </header>

      {/* Search */}
      <div className="glass shadow-soft mb-6 flex items-center gap-3 rounded-2xl px-4 py-3">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input
          placeholder="Search doctors, hospitals, symptoms…"
          className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
        />
        <button className="gradient-primary text-primary-foreground rounded-xl px-3 py-1.5 text-xs font-semibold">AI</button>
      </div>

      {/* Hero AI insight */}
      <div className="gradient-hero shadow-elegant relative mb-6 overflow-hidden rounded-3xl p-5 text-primary-foreground">
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> AI Health Insight
          </div>
          <h2 className="text-balance text-lg font-bold leading-tight">
            Your heart rate is steady today. Stay hydrated and take a 20-min walk.
          </h2>
          <div className="mt-4 flex items-center gap-3">
            <Stat icon={Heart} label="72 bpm" />
            <Stat icon={Activity} label="8.2k steps" />
            <Stat icon={TrendingUp} label="98% SpO₂" />
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <section className="mb-7 grid grid-cols-4 gap-3">
        <QuickAction to="/doctors" icon={Stethoscope} label="Doctors" tone="primary" />
        <QuickAction to="/reports" icon={FileText} label="Reports" tone="reports" />
        <QuickAction to="/blood-bank" icon={Droplet} label="Blood" tone="blood" />
        <QuickAction to="/events" icon={Calendar} label="Events" tone="events" />
      </section>

      {/* Top doctors */}
      <SectionHeader title="Top Doctors" to="/doctors" />
      <div className="mb-7 -mx-5 flex gap-4 overflow-x-auto px-5 pb-2">
        {doctors.slice(0, 4).map((d) => (
          <Link
            key={d.id}
            to="/doctors/$doctorId"
            params={{ doctorId: d.id }}
            className="glass shadow-soft min-w-[180px] rounded-3xl p-4 transition hover:scale-[1.02] hover:shadow-elegant"
          >
            <div className={`mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${d.color} text-2xl font-bold text-white shadow-soft`}>
              {d.initials}
            </div>
            <p className="text-sm font-semibold text-foreground">{d.name}</p>
            <p className="text-xs text-muted-foreground">{d.specialization}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-warning">★ {d.rating}</span>
              <span className={`h-2 w-2 rounded-full ${d.available ? "bg-success animate-pulse" : "bg-destructive"}`} />
            </div>
          </Link>
        ))}
      </div>

      {/* Upcoming appointment */}
      <SectionHeader title="Upcoming Appointment" />
      <div className="glass shadow-soft mb-7 rounded-3xl p-4">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-rose-400 to-pink-500 flex h-14 w-14 items-center justify-center rounded-2xl text-white text-lg font-bold">AK</div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Dr. Arun Kumar</p>
            <p className="text-xs text-muted-foreground">Cardiologist • GH Hospital</p>
            <p className="mt-1 text-xs font-medium text-primary">Tomorrow • 10:30 AM • Token #12</p>
          </div>
          <button className="gradient-primary text-primary-foreground rounded-xl px-3 py-2 text-xs font-semibold">View</button>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-secondary/60 px-3 py-2 text-xs">
          <span className="flex items-center gap-1.5 text-secondary-foreground"><Sparkles className="h-3.5 w-3.5 text-primary" /> AI predicted wait</span>
          <span className="font-bold text-foreground">~ 18 mins</span>
        </div>
      </div>

      {/* Blood availability */}
      <SectionHeader title="Blood Availability" to="/blood-bank" />
      <div className="mb-7 grid grid-cols-2 gap-3">
        {bloodBanks.slice(0, 4).map((b) => (
          <div key={b.id} className="glass shadow-soft rounded-2xl p-3">
            <div className="flex items-center justify-between">
              <span className="gradient-blood text-blood-foreground rounded-xl px-2.5 py-1 text-sm font-bold">{b.group}</span>
              <span className={`text-[10px] font-semibold ${b.status === "Available" ? "text-success" : b.status === "Emergency" ? "text-destructive" : "text-warning"}`}>
                {b.status}
              </span>
            </div>
            <p className="mt-2 truncate text-xs font-medium text-foreground">{b.bank}</p>
            <p className="text-[10px] text-muted-foreground">{b.units} units • {b.distance}</p>
          </div>
        ))}
      </div>

      {/* Events */}
      <SectionHeader title="Medical Events" to="/events" />
      <div className="mb-6 space-y-3">
        {events.slice(0, 2).map((e) => (
          <div key={e.id} className="glass shadow-soft flex items-center gap-3 rounded-2xl p-4">
            <div className="gradient-events text-events-foreground flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
              <Calendar className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold leading-tight">{e.title}</p>
              <p className="text-xs text-muted-foreground">{e.location} • {e.date}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </div>
        ))}
      </div>

      {/* Emergency SOS */}
      <button className="gradient-blood text-blood-foreground shadow-elegant animate-pulse-ring flex w-full items-center justify-center gap-3 rounded-3xl p-5 text-base font-bold transition hover:scale-[1.01]">
        <AlertCircle className="h-6 w-6" />
        Emergency SOS
      </button>
    </AppShell>
  );
}

function Stat({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
      <Icon className="h-3.5 w-3.5" /> {label}
    </div>
  );
}

function QuickAction({ to, icon: Icon, label, tone }: { to: string; icon: React.ComponentType<{ className?: string }>; label: string; tone: "primary" | "blood" | "events" | "reports" }) {
  const bg = {
    primary: "gradient-primary text-primary-foreground",
    blood: "gradient-blood text-blood-foreground",
    events: "gradient-events text-events-foreground",
    reports: "gradient-reports text-reports-foreground",
  }[tone];
  return (
    <Link to={to} className="flex flex-col items-center gap-2">
      <div className={`${bg} shadow-soft flex h-14 w-14 items-center justify-center rounded-2xl transition hover:scale-110`}>
        <Icon className="h-6 w-6" />
      </div>
      <span className="text-[11px] font-semibold text-foreground">{label}</span>
    </Link>
  );
}

function SectionHeader({ title, to }: { title: string; to?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-bold tracking-tight text-foreground">{title}</h2>
      {to && (
        <Link to={to} className="text-xs font-semibold text-primary">See all</Link>
      )}
    </div>
  );
}
