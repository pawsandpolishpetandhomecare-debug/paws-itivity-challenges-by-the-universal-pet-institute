import type { ActivityEntry, ActivityTotal, MetricType } from "@/backend";
import { createActor } from "@/backend";
import { getCachedData, isOnline, setCachedData } from "@/lib/offlineCache";
import { SYNC_ACTIONS, queueAction } from "@/lib/syncQueue";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useAddActivityEntry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      activityName,
      metricType,
      metricValue,
      dateKey,
    }: {
      activityName: string;
      metricType: MetricType;
      metricValue: bigint;
      dateKey: bigint;
    }) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.LOG_ACTIVITY, {
            activityName,
            metricType,
            metricValue: metricValue.toString(),
            dateKey: dateKey.toString(),
          });
          return;
        }
        throw new Error("Actor not available");
      }
      return actor.addActivityEntry(
        activityName,
        metricType,
        metricValue,
        dateKey,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activity-entries"] });
      queryClient.invalidateQueries({ queryKey: ["activity-totals"] });
      queryClient.invalidateQueries({ queryKey: ["total-activity"] });
      toast.success("Activity recorded successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to record activity");
    },
  });
}

export function useGetMyActivityEntries() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: ["activity-entries"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getMyActivityEntries();
      setCachedData("activity-entries", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => getCachedData<ActivityEntry[]>("activity-entries") ?? [],
  });
}

export function useGetTotalActivityByName(activityName: string) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: ["total-activity", activityName],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      const result = await actor.getTotalActivityByName(activityName);
      setCachedData(`total-activity:${activityName}`, result.toString());
      return result;
    },
    enabled: !!actor && !isFetching && activityName.length > 0,
    initialData: () => {
      const cached = getCachedData<string>(`total-activity:${activityName}`);
      return cached ? BigInt(cached) : BigInt(0);
    },
  });
}

export function useGetAllMyActivityTotals() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ActivityTotal[]>({
    queryKey: ["activity", "totals"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getAllMyActivityTotals();
      setCachedData("activity:totals", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => getCachedData<ActivityTotal[]>("activity:totals") ?? [],
  });
}
