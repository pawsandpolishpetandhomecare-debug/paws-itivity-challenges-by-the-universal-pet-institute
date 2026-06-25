import { cn } from "@/lib/utils";
import { isAdmin } from "@/types";
import type { User } from "@/types";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Footprints,
  Home,
  MessageCircle,
  Shield,
  Trophy,
  User as UserIcon,
} from "lucide-react";

interface NavigationProps {
  user: User | null;
}

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/challenges", label: "Challenges", icon: Trophy },
  { to: "/tracker", label: "Tracker", icon: Footprints },
  { to: "/chat", label: "Chat", icon: MessageCircle },
  { to: "/profile", label: "Profile", icon: UserIcon },
];

function UserAvatar({
  user,
  size = "md",
}: { user: User | null; size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-11 h-11",
  };

  if (user?.profile?.avatar) {
    return (
      <img
        src={user.profile.avatar}
        alt={user.profile.username || "User"}
        className={cn(
          sizeClasses[size],
          "rounded-full object-cover ring-2 ring-primary/30",
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        sizeClasses[size],
        "rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-primary/30",
      )}
    >
      <UserIcon className="w-4 h-4 text-primary" />
    </div>
  );
}

export function Navigation({ user }: NavigationProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  const adminItem = { to: "/admin", label: "Admin", icon: Shield };
  const showAdmin = isAdmin(user);

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="hidden lg:flex flex-col w-64 bg-card border-r border-border h-screen sticky top-0">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Footprints className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              Paws-itivity Challenges
            </span>
          </Link>
        </div>

        <div className="flex-1 px-3 py-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              currentPath === item.to || currentPath.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                data-ocid={`nav.${item.label.toLowerCase()}.link`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {showAdmin && (
            <Link
              to={adminItem.to}
              data-ocid="nav.admin.link"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                currentPath === adminItem.to ||
                  currentPath.startsWith(`${adminItem.to}/`)
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <Shield className="w-5 h-5 shrink-0" />
              <span>{adminItem.label}</span>
            </Link>
          )}
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-2 mb-3">
            <UserAvatar user={user} size="sm" />
            <span className="text-sm font-medium text-foreground truncate max-w-[120px]">
              {user?.profile?.username || "Guest"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Paws-itivity Challenges
          </p>
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              currentPath === item.to || currentPath.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                data-ocid={`nav.mobile.${item.label.toLowerCase()}.link`}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-smooth min-w-[56px]",
                  isActive ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}

          {showAdmin && (
            <Link
              to={adminItem.to}
              data-ocid="nav.mobile.admin.link"
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-smooth min-w-[56px]",
                currentPath === adminItem.to ||
                  currentPath.startsWith(`${adminItem.to}/`)
                  ? "text-primary"
                  : "text-muted-foreground",
              )}
            >
              <Shield className="w-5 h-5" />
              <span className="text-[10px] font-medium">{adminItem.label}</span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
