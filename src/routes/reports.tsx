import { createFileRoute } from "@tanstack/react-router";
import { Upload, Sparkles, FileText } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { reports } from "@/lib/mock-data";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Medical Reports — Mediverse AI" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  return (
    <AppShell>
      <PageHeader title="Medical Reports" subtitle="AI-powered insights" />

      <button className="gradient-reports text-reports-foreground shadow-elegant mb-5 flex w-full items-center justify-center gap-2 rounded-3xl py-4 text-sm font-bold transition hover:scale-[1.01]">
        <Upload className="h-5 w-5" /> Upload New Report (PDF/Image)
      </button>

      <div className="glass shadow-soft mb-5 rounded-3xl p-4">
        <div className="mb-2 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-bold">AI Health Timeline</h3>
        </div>
        <p className="text-xs text-muted-foreground">Sugar trending up over last 30 days. Cholesterol stable. Overall risk: <span className="font-bold text-warning">Moderate</span>.</p>
      </div>

      <div className="space-y-4">
        {reports.map((r) => {
          const tone =
            r.status === "Normal" ? "bg-success/15 text-success" : r.status === "Attention" ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive";
          return (
            <div key={r.id} className="glass shadow-soft rounded-3xl p-4">
              <div className="flex items-start gap-3">
                <div className="gradient-reports text-reports-foreground flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold">{r.title}</p>
                      <p className="text-xs text-muted-foreground">{r.date} • {r.doctor}</p>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone}`}>{r.status}</span>
                  </div>
                  <div className="mt-3 rounded-2xl bg-secondary/60 p-3">
                    <p className="mb-1 flex items-center gap-1 text-[10px] font-semibold text-primary"><Sparkles className="h-3 w-3" /> AI SUMMARY</p>
                    <p className="text-xs leading-relaxed text-foreground">{r.summary}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
