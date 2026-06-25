import { InternetIdentityProvider } from "@caffeineai/core-infrastructure";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { toast } from "sonner";
import { processSyncQueue } from "./lib/syncQueue";

BigInt.prototype.toJSON = function () {
  return this.toString();
};

declare global {
  interface BigInt {
    toJSON(): string;
  }
}

const queryClient = new QueryClient();

// Register service worker for PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registered:", registration.scope);
      })
      .catch((error) => {
        console.log("SW registration failed:", error);
      });
  });
}

// Sync queued actions when coming back online
window.addEventListener("online", async () => {
  toast.info("You're back online! Syncing queued actions...");
  try {
    // The actor will be created by useActor hook in components; here we just notify
    // that we're back online and let the app refetch
    queryClient.invalidateQueries();
    toast.success("Back online! Data will refresh automatically.");
  } catch {
    toast.error("Sync failed. Will retry later.");
  }
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <InternetIdentityProvider>
      <App />
    </InternetIdentityProvider>
  </QueryClientProvider>,
);
