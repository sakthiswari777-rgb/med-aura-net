import { createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, CheckCircle2, QrCode } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { doctors } from "@/lib/mock-data";

export const Route = createFileRoute("/appointment/$doctorId")({
  component: AppointmentBooking,
});

const days = Array.from({ length: 7 }).map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return { date: d, key: d.toISOString() };
});
const slots = ["09:00", "09:30", "10:30", "11:00", "11:30", "14:00", "15:30", "16:00", "17:30"];

function AppointmentBooking() {
  const { doctorId } = Route.useParams();
  const navigate = useNavigate();
  const d = doctors.find((x) => x.id === doctorId);
  if (!d) throw notFound();

  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>("10:30");
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    return (
      <AppShell>
        <PageHeader title="Confirmed" back={false} />
        <div className="glass shadow-elegant rounded-3xl p-8 text-center">
          <div className="gradient-primary text-primary-foreground mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full shadow-glow">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-xl font-bold">Appointment Confirmed</h2>
          <p className="mt-1 text-sm text-muted-foreground">{d.name} • {days[day].date.toDateString()} • {slot}</p>

          <div className="mt-6 rounded-3xl bg-gradient-to-br from-primary/10 to-events/10 p-6">
            <p className="text-xs font-semibold text-muted-foreground">Digital Token</p>
            <p className="mt-1 text-5xl font-black text-primary">#27</p>
            <div className="mx-auto mt-4 flex h-32 w-32 items-center justify-center rounded-2xl bg-white shadow-soft">
              <QrCode className="h-24 w-24 text-foreground" />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Scan at hospital reception</p>
          </div>

          <button
            onClick={() => navigate({ to: "/" })}
            className="gradient-primary text-primary-foreground mt-6 w-full rounded-2xl py-3 text-sm font-bold"
          >
            Back to Home
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <PageHeader title="Book Appointment" subtitle={d.name} />

      <div className="glass shadow-soft mb-5 flex items-center gap-3 rounded-2xl p-4">
        <Sparkles className="h-5 w-5 text-primary" />
        <p className="flex-1 text-xs">
          <span className="font-bold">AI predicts ~18 min wait</span> for your slot. Off-peak times have shorter queues.
        </p>
      </div>

      <h3 className="mb-3 text-sm font-bold">Select Date</h3>
      <div className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1">
        {days.map((dd, i) => {
          const active = i === day;
          return (
            <button
              key={dd.key}
              onClick={() => setDay(i)}
              className={`flex shrink-0 flex-col items-center rounded-2xl px-4 py-3 text-xs transition ${
                active ? "gradient-primary text-primary-foreground shadow-soft" : "glass text-foreground"
              }`}
            >
              <span className="font-medium opacity-80">{dd.date.toLocaleDateString("en", { weekday: "short" })}</span>
              <span className="text-lg font-bold">{dd.date.getDate()}</span>
            </button>
          );
        })}
      </div>

      <h3 className="mb-3 text-sm font-bold">Select Time</h3>
      <div className="mb-6 grid grid-cols-3 gap-3">
        {slots.map((s) => {
          const active = s === slot;
          return (
            <button
              key={s}
              onClick={() => setSlot(s)}
              className={`rounded-2xl py-3 text-sm font-semibold transition ${
                active ? "gradient-primary text-primary-foreground shadow-soft" : "glass text-foreground"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>

      <div className="glass shadow-soft mb-5 rounded-2xl p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Consultation Fee</span>
          <span className="font-bold">₹{d.fee}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Platform Fee</span>
          <span className="font-bold">₹20</span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t pt-2 text-sm">
          <span className="font-semibold">Total</span>
          <span className="text-lg font-black text-primary">₹{d.fee + 20}</span>
        </div>
      </div>

      <button
        disabled={!slot}
        onClick={() => setConfirmed(true)}
        className="gradient-primary text-primary-foreground shadow-elegant w-full rounded-3xl py-4 text-base font-bold transition hover:scale-[1.01] disabled:opacity-50"
      >
        Confirm Appointment
      </button>
    </AppShell>
  );
}
