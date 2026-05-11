import { createFileRoute } from "@tanstack/react-router";
import { Droplet, MapPin, AlertCircle, Sparkles } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { bloodBanks } from "@/lib/mock-data";

export const Route = createFileRoute("/blood-bank")({
  head: () => ({ meta: [{ title: "Blood Bank — Mediverse AI" }] }),
  component: BloodBankPage,
});

const groups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function BloodBankPage() {
  const [g, setG] = useState("All");
  const filtered = g === "All" ? bloodBanks : bloodBanks.filter((b) => b.group === g);

  return (
    <AppShell>
      <PageHeader title="Blood Bank" subtitle="Live availability near you" />

      <div className="gradient-blood text-blood-foreground shadow-elegant mb-5 flex items-center gap-3 rounded-3xl p-4">
        <AlertCircle className="h-6 w-6 animate-pulse" />
        <div className="flex-1">
          <p className="text-sm font-bold">Emergency? Tap to broadcast</p>
          <p className="text-xs opacity-90">AI matches you with nearest donors instantly.</p>
        </div>
        <button className="rounded-xl bg-white/20 px-3 py-2 text-xs font-bold backdrop-blur">Request</button>
      </div>

      <div className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {groups.map((x) => (
          <button
            key={x}
            onClick={() => setG(x)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
              g === x ? "gradient-blood text-blood-foreground shadow-soft" : "glass text-foreground"
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      <div className="glass shadow-soft mb-5 flex items-center gap-2 rounded-2xl p-3">
        <Sparkles className="h-4 w-4 text-primary" />
        <p className="text-xs"><span className="font-bold">AI urgency score:</span> AB- shortage detected in 5km radius. Donors notified.</p>
      </div>

      <div className="space-y-3">
        {filtered.map((b) => {
          const tone = b.status === "Available" ? "text-success bg-success/15" : b.status === "Emergency" ? "text-destructive bg-destructive/15" : "text-warning bg-warning/15";
          return (
            <div key={b.id} className="glass shadow-soft flex items-center gap-4 rounded-3xl p-4">
              <div className="gradient-blood text-blood-foreground flex h-16 w-16 flex-col items-center justify-center rounded-2xl">
                <Droplet className="h-4 w-4" />
                <span className="text-base font-black">{b.group}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">{b.bank}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {b.distance} • {b.units} units
                </p>
                <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${tone}`}>{b.status}</span>
              </div>
              <button className="gradient-primary text-primary-foreground rounded-xl px-3 py-2 text-xs font-bold">Request</button>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
