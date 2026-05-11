import { createFileRoute } from "@tanstack/react-router";
import { Calendar, MapPin, Users, Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { events } from "@/lib/mock-data";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Medical Events — Mediverse AI" }] }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <AppShell>
      <PageHeader title="Medical Events" subtitle="Camps, drives & awareness near you" />

      <div className="glass shadow-soft mb-5 flex items-center gap-2 rounded-2xl p-3">
        <Sparkles className="h-4 w-4 text-primary" />
        <p className="text-xs">
          <span className="font-bold">AI recommends</span> the Diabetes Checkup Camp based on your recent reports.
        </p>
      </div>

      <div className="space-y-4">
        {events.map((e) => (
          <div key={e.id} className="glass shadow-soft overflow-hidden rounded-3xl">
            <div className="gradient-events relative h-24 p-4 text-events-foreground">
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10 blur-xl" />
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold backdrop-blur">{e.type}</span>
              <h3 className="mt-2 text-base font-bold leading-tight">{e.title}</h3>
            </div>
            <div className="p-4">
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <p className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-primary" /> {e.date}</p>
                <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" /> {e.location}</p>
                <p className="flex items-center gap-2"><Users className="h-3.5 w-3.5 text-primary" /> {e.attendees} registered</p>
              </div>
              <button className="gradient-primary text-primary-foreground mt-4 w-full rounded-2xl py-2.5 text-sm font-bold transition hover:scale-[1.01]">
                Register Free
              </button>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
