import { Link, useLocation } from "@tanstack/react-router";
import { Home, Stethoscope, FileText, Droplet, User } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/doctors", label: "Doctors", icon: Stethoscope },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/blood-bank", label: "Blood", icon: Droplet },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-4 left-1/2 z-50 w-[min(560px,calc(100vw-1.5rem))] -translate-x-1/2">
      <div className="glass shadow-elegant flex items-center justify-around rounded-full px-2 py-2">
        {items.map(({ to, label, icon: Icon }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              className="group relative flex flex-1 flex-col items-center gap-0.5 rounded-full px-2 py-2 transition"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  active ? "gradient-primary text-primary-foreground shadow-glow scale-110" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <span className={`text-[10px] font-medium ${active ? "text-primary" : "text-muted-foreground"}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
