import { useEffect, useState } from "react";

interface NetworkStatus {
  online: boolean;
  effectiveType: string | undefined;
  downlink: number | undefined;
}

export function useNetworkStatus(): NetworkStatus {
  const [status, setStatus] = useState<NetworkStatus>({
    online: navigator.onLine,
    effectiveType: (
      navigator as Navigator & { connection?: NetworkInformation }
    ).connection?.effectiveType,
    downlink: (navigator as Navigator & { connection?: NetworkInformation })
      .connection?.downlink,
  });

  useEffect(() => {
    const handleOnline = () => {
      setStatus((prev) => ({ ...prev, online: true }));
    };
    const handleOffline = () => {
      setStatus((prev) => ({ ...prev, online: false }));
    };

    const connection = (
      navigator as Navigator & { connection?: NetworkInformation }
    ).connection;
    const handleConnectionChange = () => {
      setStatus({
        online: navigator.onLine,
        effectiveType: connection?.effectiveType,
        downlink: connection?.downlink,
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    connection?.addEventListener("change", handleConnectionChange);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      connection?.removeEventListener("change", handleConnectionChange);
    };
  }, []);

  return status;
}

interface NetworkInformation {
  effectiveType?: string;
  downlink?: number;
  addEventListener(type: string, listener: EventListener): void;
  removeEventListener(type: string, listener: EventListener): void;
}
