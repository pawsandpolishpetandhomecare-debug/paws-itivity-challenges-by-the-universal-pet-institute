import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { RefreshCw, Wifi, WifiOff } from "lucide-react";
import { useEffect, useState } from "react";

export function NetworkStatusBanner() {
  const { online } = useNetworkStatus();
  const [showBanner, setShowBanner] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!online) {
      setShowBanner(true);
      setWasOffline(true);
    } else if (wasOffline) {
      // Show "back online" briefly then hide
      const timer = setTimeout(() => {
        setShowBanner(false);
        setWasOffline(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [online, wasOffline]);

  if (!showBanner) return null;

  return (
    <div
      data-ocid="network.status.banner"
      className={`fixed top-0 left-0 right-0 z-[60] px-4 py-2 text-center text-xs font-medium transition-colors duration-300 ${
        online
          ? "bg-success/90 text-success-foreground"
          : "bg-destructive/90 text-destructive-foreground"
      }`}
    >
      <div className="flex items-center justify-center gap-2">
        {online ? (
          <>
            <Wifi className="w-3.5 h-3.5" />
            <span>Back online — syncing your data</span>
            <RefreshCw className="w-3 h-3 animate-spin" />
          </>
        ) : (
          <>
            <WifiOff className="w-3.5 h-3.5" />
            <span>
              Offline mode — your data is saved locally and will sync when you
              reconnect
            </span>
          </>
        )}
      </div>
    </div>
  );
}
