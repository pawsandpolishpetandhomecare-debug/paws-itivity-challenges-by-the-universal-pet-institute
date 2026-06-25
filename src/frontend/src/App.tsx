import { InstallPrompt } from "@/components/InstallPrompt";
import { Layout } from "@/components/Layout";
import { NetworkStatusBanner } from "@/components/NetworkStatusBanner";
import { RegistrationModal } from "@/components/RegistrationModal";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth, useGetMe } from "@/hooks/useAuth";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Toaster } from "sonner";

// Lazy load pages for code splitting
const HomePage = lazy(() => import("@/pages/Home"));
const ChallengesPage = lazy(() => import("@/pages/Challenges"));
const ChallengeDetailPage = lazy(() => import("@/pages/ChallengeDetail"));
const TrackerPage = lazy(() => import("@/pages/Tracker"));
const ChatPage = lazy(() => import("@/pages/Chat"));
const ProfilePage = lazy(() => import("@/pages/Profile"));
const AdminPage = lazy(() => import("@/pages/Admin"));
const FeedPage = lazy(() => import("@/pages/Feed"));
const NotFoundPage = lazy(() => import("@/pages/NotFound"));

function LoadingFallback() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-6">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-32" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl mt-4">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    </div>
  );
}

// Root route with Layout
const rootRoute = createRootRoute({
  component: function RootComponent() {
    const { data: user, isLoading } = useGetMe();
    const { login, isAuthenticated, isLoggingIn } = useAuth();

    if (isLoading || isLoggingIn) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-background">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground">Loading...</p>
          </div>
        </div>
      );
    }

    return (
      <>
        <Layout
          user={user || null}
          onLogin={login}
          isAuthenticated={isAuthenticated}
        >
          <Suspense fallback={<LoadingFallback />}>
            <Outlet />
          </Suspense>
        </Layout>
        <RegistrationModal
          open={!user && user !== undefined && !isLoading && isAuthenticated}
          onOpenChange={() => {}}
        />
      </>
    );
  },
});

// Child routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const challengesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/challenges",
  component: ChallengesPage,
});

const challengeDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/challenges/$challengeId",
  component: ChallengeDetailPage,
});

const trackerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tracker",
  component: TrackerPage,
});

const chatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat",
  component: ChatPage,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: ProfilePage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});

const feedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/feed",
  component: FeedPage,
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  component: NotFoundPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  challengesRoute,
  challengeDetailRoute,
  trackerRoute,
  chatRoute,
  profileRoute,
  adminRoute,
  feedRoute,
  notFoundRoute,
]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  defaultStaleTime: 5 * 60 * 1000,
});

// Register router for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <NetworkStatusBanner />
      <RouterProvider router={router} />
      <InstallPrompt />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "oklch(var(--card))",
            color: "oklch(var(--card-foreground))",
            border: "1px solid oklch(var(--border))",
          },
        }}
      />
    </>
  );
}
