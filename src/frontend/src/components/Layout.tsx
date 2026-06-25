import { NotificationBell } from "@/components/NotificationBell";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isAdmin } from "@/types";
import type { User } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Footprints,
  Home,
  LogIn,
  Menu,
  MessageCircle,
  Rss,
  Shield,
  Trophy,
  User as UserIcon,
  X,
} from "lucide-react";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogin: () => void;
  isAuthenticated: boolean;
}

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/challenges", label: "Challenges", icon: Trophy },
  { to: "/feed", label: "Feed", icon: Rss },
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

export function Layout({
  children,
  user,
  onLogin,
  isAuthenticated,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const showAdmin = isAdmin(user);
  const isGuest = !isAuthenticated;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border h-screen sticky top-0 shrink-0">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-subtle">
              <Footprints className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground tracking-tight">
              Paws-itivity Challenges
            </span>
          </Link>
        </div>

        <div className="flex-1 px-3 py-2 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                data-ocid={`sidebar.${item.label.toLowerCase()}.link`}
                activeProps={{
                  className: "bg-primary/10 text-primary",
                }}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {showAdmin && (
            <Link
              to="/admin"
              data-ocid="sidebar.admin.link"
              activeProps={{
                className: "bg-primary/10 text-primary",
              }}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <Shield className="w-5 h-5 shrink-0" />
              <span>Admin</span>
            </Link>
          )}
        </div>

        <div className="p-4 border-t border-border mt-auto">
          {isGuest ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
                  <UserIcon className="w-4 h-4 text-muted-foreground" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  Guest
                </span>
              </div>
              <Button
                onClick={onLogin}
                data-ocid="sidebar.login.button"
                className="w-full"
                size="sm"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Log In / Get Started
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <UserAvatar user={user} size="sm" />
                <span className="text-sm font-medium text-foreground truncate max-w-[120px]">
                  {user?.profile?.username || "Guest"}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <ThemeToggle />
                {user && <NotificationBell />}
              </div>
            </div>
          )}
          <p className="text-xs text-muted-foreground text-center mt-3">
            &copy; {new Date().getFullYear()}{" "}
            <a
              href="https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=pawsitivity"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-smooth"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Footprints className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold text-foreground">
              Paws-itivity Challenges
            </span>
          </Link>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            {user && <NotificationBell />}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-ocid="mobile.menu.toggle_button"
              className="p-2 rounded-lg hover:bg-accent transition-smooth"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="absolute top-14 left-0 right-0 bg-card border-b border-border shadow-elevated">
            <div className="p-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    data-ocid={`mobile.nav.${item.label.toLowerCase()}.link`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-smooth"
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              {showAdmin && (
                <Link
                  to="/admin"
                  data-ocid="mobile.nav.admin.link"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-smooth"
                >
                  <Shield className="w-5 h-5 shrink-0" />
                  <span>Admin</span>
                </Link>
              )}
              {isGuest && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogin();
                  }}
                  data-ocid="mobile.nav.login.button"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/10 transition-smooth w-full text-left"
                >
                  <LogIn className="w-5 h-5 shrink-0" />
                  <span>Log In / Get Started</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="lg:pt-0 pt-14 pb-20 lg:pb-0">{children}</div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
        <div className="flex items-center justify-around px-1 py-1.5">
          {navItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                data-ocid={`bottom.nav.${item.label.toLowerCase()}.link`}
                activeProps={{
                  className: "text-primary",
                }}
                className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-muted-foreground transition-smooth min-w-[52px]"
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
          {isGuest ? (
            <button
              type="button"
              onClick={onLogin}
              data-ocid="bottom.nav.login.button"
              className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-muted-foreground transition-smooth min-w-[52px]"
            >
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                <LogIn className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="text-[10px] font-medium">Log In</span>
            </button>
          ) : (
            <Link
              to="/profile"
              data-ocid="bottom.nav.profile.link"
              activeProps={{
                className: "text-primary",
              }}
              className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-muted-foreground transition-smooth min-w-[52px]"
            >
              <UserAvatar user={user} size="sm" />
              <span className="text-[10px] font-medium">Profile</span>
            </Link>
          )}
          {showAdmin && (
            <Link
              to="/admin"
              data-ocid="bottom.nav.admin.link"
              activeProps={{
                className: "text-primary",
              }}
              className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-muted-foreground transition-smooth min-w-[52px]"
            >
              <Shield className="w-5 h-5" />
              <span className="text-[10px] font-medium">Admin</span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
