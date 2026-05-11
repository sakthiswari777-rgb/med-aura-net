import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Star, MapPin, Award, Clock, MessageCircle, Phone } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { doctors } from "@/lib/mock-data";

export const Route = createFileRoute("/doctors/$doctorId")({
  component: DoctorDetail,
});

function DoctorDetail() {
  const { doctorId } = Route.useParams();
  const d = doctors.find((x) => x.id === doctorId);
  if (!d) throw notFound();

  return (
    <AppShell>
      <PageHeader title="Doctor Profile" />

      <div className="glass shadow-elegant mb-5 overflow-hidden rounded-3xl p-6 text-center">
        <div className={`bg-gradient-to-br ${d.color} mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-3xl text-4xl font-bold text-white shadow-glow`}>
          {d.initials}
        </div>
        <h2 className="text-xl font-bold">{d.name}</h2>
        <p className="text-sm font-medium text-primary">{d.specialization}</p>
        <p className="mt-1 flex items-center justify-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{d.hospital}</p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <Stat icon={Star} label="Rating" value={d.rating.toString()} />
          <Stat icon={Award} label="Experience" value={`${d.experience} yrs`} />
          <Stat icon={Clock} label="Fee" value={`₹${d.fee}`} />
        </div>
      </div>

      <div className="glass shadow-soft mb-5 rounded-3xl p-5">
        <h3 className="mb-2 text-sm font-bold">About</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{d.about}</p>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3">
        <button className="glass shadow-soft flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold">
          <MessageCircle className="h-4 w-4 text-primary" /> Chat
        </button>
        <button className="glass shadow-soft flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold">
          <Phone className="h-4 w-4 text-primary" /> Call
        </button>
      </div>

      <Link
        to="/appointment/$doctorId"
        params={{ doctorId: d.id }}
        className={`gradient-primary text-primary-foreground shadow-elegant block w-full rounded-3xl py-4 text-center text-base font-bold transition hover:scale-[1.01] ${!d.available && "opacity-60"}`}
      >
        {d.available ? "Book Appointment" : "Join Waitlist"}
      </Link>
    </AppShell>
  );
}

function Stat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-secondary/60 p-3">
      <Icon className="mx-auto mb-1 h-4 w-4 text-primary" />
      <p className="text-sm font-bold">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
  );
}
