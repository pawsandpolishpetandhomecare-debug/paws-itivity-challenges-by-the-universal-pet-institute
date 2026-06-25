import { createActor } from "@/backend";
import type { EmailPreferences, Notification } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getActorMethods(actor: any) {
  return {
    getMyNotifications: actor.getMyNotifications as () => Promise<
      Notification[]
    >,
    getUnreadNotificationCount:
      actor.getUnreadNotificationCount as () => Promise<bigint>,
    markNotificationAsRead: actor.markNotificationAsRead as (
      id: bigint,
    ) => Promise<boolean>,
    markAllNotificationsAsRead:
      actor.markAllNotificationsAsRead as () => Promise<boolean>,
    getMyEmailPreferences:
      actor.getMyEmailPreferences as () => Promise<EmailPreferences | null>,
    updateMyEmailPreferences: actor.updateMyEmailPreferences as (
      challengeUpdates: boolean,
      socialActivity: boolean,
      systemAnnouncements: boolean,
      achievementAlerts: boolean,
      digestFrequency: "daily" | "weekly" | "never",
    ) => Promise<EmailPreferences>,
  };
}

export function useGetMyNotifications() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Notification[]>({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return [];
      const methods = getActorMethods(actor);
      return methods.getMyNotifications();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15000,
  });
}

export function useGetUnreadNotificationCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["notifications", "unread-count"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      const methods = getActorMethods(actor);
      return methods.getUnreadNotificationCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10000,
  });
}

export function useMarkNotificationAsRead() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (notificationId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.markNotificationAsRead(notificationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to mark as read");
    },
  });
}

export function useMarkAllNotificationsAsRead() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.markAllNotificationsAsRead();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("All notifications marked as read");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to mark all as read");
    },
  });
}

export function useGetMyEmailPreferences() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<EmailPreferences | null>({
    queryKey: ["email-preferences"],
    queryFn: async () => {
      if (!actor) return null;
      const methods = getActorMethods(actor);
      return methods.getMyEmailPreferences();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateMyEmailPreferences() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (prefs: {
      challengeUpdates: boolean;
      socialActivity: boolean;
      systemAnnouncements: boolean;
      achievementAlerts: boolean;
      digestFrequency: "daily" | "weekly" | "never";
    }) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.updateMyEmailPreferences(
        prefs.challengeUpdates,
        prefs.socialActivity,
        prefs.systemAnnouncements,
        prefs.achievementAlerts,
        prefs.digestFrequency,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["email-preferences"] });
      toast.success("Email preferences updated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update preferences");
    },
  });
}
