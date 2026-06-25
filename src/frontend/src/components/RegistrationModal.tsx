import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegister } from "@/hooks/useAuth";
import { UserPlus, X } from "lucide-react";
import { useState } from "react";

interface RegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RegistrationModal({
  open,
  onOpenChange,
}: RegistrationModalProps) {
  const [username, setUsername] = useState("");
  const registerMutation = useRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    registerMutation.mutate(username.trim(), {
      onSuccess: () => {
        setUsername("");
        onOpenChange(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-ocid="registration.dialog">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="font-display text-xl">
                Complete Your Profile
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Choose a username to get started
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm font-medium">
              Username
            </Label>
            <Input
              id="username"
              placeholder="Enter your username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              data-ocid="registration.username.input"
              className="w-full"
              autoFocus
              minLength={2}
              maxLength={32}
            />
            <p className="text-xs text-muted-foreground">
              This will be your public display name on Paws-itivity Challenges
              by The Universal Pet Institute
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
              data-ocid="registration.cancel.button"
            >
              <X className="w-4 h-4 mr-1" /> Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={registerMutation.isPending || !username.trim()}
              data-ocid="registration.submit.button"
            >
              {registerMutation.isPending ? "Creating..." : "Create Profile"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
