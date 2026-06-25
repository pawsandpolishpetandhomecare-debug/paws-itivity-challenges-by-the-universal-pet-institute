import { Button } from "@/components/ui/button";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";
import { Download, X } from "lucide-react";
import { useEffect, useState } from "react";

export function InstallPrompt() {
  const { canInstall, promptInstall, dismissPrompt } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("pawsitivity-install-dismissed");
    if (stored) {
      const dismissedAt = Number.parseInt(stored, 10);
      // Re-show after 7 days
      if (Date.now() - dismissedAt > 7 * 24 * 60 * 60 * 1000) {
        localStorage.removeItem("pawsitivity-install-dismissed");
        setDismissed(false);
      } else {
        setDismissed(true);
      }
    }
  }, []);

  if (!canInstall || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem(
      "pawsitivity-install-dismissed",
      Date.now().toString(),
    );
    dismissPrompt();
  };

  return (
    <div
      data-ocid="install.prompt.banner"
      className="fixed bottom-20 left-4 right-4 lg:bottom-6 lg:left-auto lg:right-6 lg:w-80 z-50 bg-card border border-border rounded-xl shadow-elevated p-4 animate-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <Download className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-foreground">
            Install Paws-itivity
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Add to your home screen for quick access and offline tracking.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <Button
              size="sm"
              className="h-8 text-xs"
              onClick={promptInstall}
              data-ocid="install.prompt.primary_button"
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              Install
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 text-xs text-muted-foreground"
              onClick={handleDismiss}
              data-ocid="install.prompt.dismiss_button"
            >
              Not now
            </Button>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          className="p-1 rounded-md hover:bg-accent transition-smooth shrink-0"
          aria-label="Dismiss install prompt"
          data-ocid="install.prompt.close_button"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
