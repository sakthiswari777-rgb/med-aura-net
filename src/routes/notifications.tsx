import { createFileRoute } from "@tanstack/react-router";
import { Bell, Calendar, Droplet, FileText, Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Mediverse AI" }] }),
  component: NotificationsPage,
});

const items = [
  { icon: Calendar, color: "gradient-primary", title: "Appointment reminder", desc: "Dr. Arun Kumar tomorrow at 10:30 AM", time: "2h ago" },
  { icon: Sparkles, color: "gradient-events", title: "AI Insight", desc: "Your sugar reading needs attention. Tap for advice.", time: "5h ago" },
  { icon: Droplet, color: "gradient-blood", title: "Blood request near you", desc: "AB- needed urgently at City Blood Hub", time: "Yesterday" },
  { icon: FileText, color: "gradient-reports", title: "Report ready", desc: "Lipid Profile summary is available", time: "2 days ago" },
  { icon: Bell, color: "gradient-primary", title: "Vaccination drive", desc: "Free flu shots this Saturday at GH Hospital", time: "3 days ago" },
];

function NotificationsPage() {
  return (
    <AppShell>
      <PageHeader title="Notifications" />
      <div className="space-y-3">
        {items.map((n, i) => (
          <div key={i} className="glass shadow-soft flex gap-3 rounded-2xl p-4">
            <div className={`${n.color} text-primary-foreground flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl`}>
              <n.icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold">{n.title}</p>
              <p className="text-xs text-muted-foreground">{n.desc}</p>
              <p className="mt-1 text-[10px] text-muted-foreground/70">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
