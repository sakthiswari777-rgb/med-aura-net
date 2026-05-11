import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal, Star, MapPin } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { doctors } from "@/lib/mock-data";

export const Route = createFileRoute("/doctors")({
  head: () => ({ meta: [{ title: "Find Doctors — Mediverse AI" }] }),
  component: DoctorsPage,
});

const specs = ["All", "Cardiologist", "Neurologist", "Orthopedic", "Dermatologist", "General Physician"];

function DoctorsPage() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("All");
  const filtered = doctors.filter(
    (d) => (spec === "All" || d.specialization === spec) && (d.name.toLowerCase().includes(q.toLowerCase()) || d.hospital.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <AppShell>
      <PageHeader title="Find Doctors" subtitle={`${filtered.length} specialists available`} />

      <div className="glass shadow-soft mb-4 flex items-center gap-3 rounded-2xl px-4 py-3">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name or hospital"
          className="flex-1 bg-transparent text-sm focus:outline-none"
        />
        <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
      </div>

      <div className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {specs.map((s) => (
          <button
            key={s}
            onClick={() => setSpec(s)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
              spec === s ? "gradient-primary text-primary-foreground shadow-soft" : "glass text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((d) => (
          <Link
            key={d.id}
            to="/doctors/$doctorId"
            params={{ doctorId: d.id }}
            className="glass shadow-soft block rounded-3xl p-4 transition hover:scale-[1.01] hover:shadow-elegant"
          >
            <div className="flex gap-4">
              <div className={`bg-gradient-to-br ${d.color} flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold text-white`}>
                {d.initials}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-foreground">{d.name}</p>
                    <p className="text-xs text-primary font-medium">{d.specialization}</p>
                  </div>
                  <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${d.available ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${d.available ? "bg-success" : "bg-destructive"}`} />
                    {d.available ? "Available" : "Busy"}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {d.hospital}</p>
                <div className="mt-2 flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1 font-semibold text-warning"><Star className="h-3 w-3 fill-current" />{d.rating}</span>
                  <span className="text-muted-foreground">{d.experience} yrs exp</span>
                  <span className="ml-auto font-bold text-foreground">₹{d.fee}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
