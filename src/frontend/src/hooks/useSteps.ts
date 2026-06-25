import { createActor } from "@/backend";
import { getCachedData, isOnline, setCachedData } from "@/lib/offlineCache";
import { SYNC_ACTIONS, queueAction } from "@/lib/syncQueue";
import type { StepEntry, StepSummary, WeeklySummary } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useAddSteps() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      dateKey,
      steps,
    }: { dateKey: bigint; steps: bigint }) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.LOG_STEPS, {
            dateKey: dateKey.toString(),
            steps: steps.toString(),
          });
          return;
        }
        throw new Error("Actor not available");
      }
      return actor.addSteps(dateKey, steps);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["steps"] });
      toast.success("Steps recorded successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to record steps");
    },
  });
}

export function useGetStepsForDate(dateKey: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StepEntry | null>({
    queryKey: ["steps", "date", dateKey?.toString()],
    queryFn: async () => {
      if (!actor || !dateKey) return null;
      const result = await actor.getStepsForDate(dateKey);
      if (result) setCachedData(`steps:date:${dateKey.toString()}`, result);
      return result;
    },
    enabled: !!actor && !!dateKey && !isFetching,
    initialData: () =>
      getCachedData<StepEntry | null>(`steps:date:${dateKey?.toString()}`),
  });
}

export function useGetStepsForDateRange(
  startDate: bigint | undefined,
  endDate: bigint | undefined,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StepSummary[]>({
    queryKey: ["steps", "range", startDate?.toString(), endDate?.toString()],
    queryFn: async () => {
      if (!actor || !startDate || !endDate) return [];
      const result = await actor.getStepsForDateRange(startDate, endDate);
      setCachedData(
        `steps:range:${startDate.toString()}:${endDate.toString()}`,
        result,
      );
      return result;
    },
    enabled: !!actor && !!startDate && !!endDate && !isFetching,
    initialData: () =>
      getCachedData<StepSummary[]>(
        `steps:range:${startDate?.toString()}:${endDate?.toString()}`,
      ) ?? [],
  });
}

export function useGetTotalSteps() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["steps", "total"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      const result = await actor.getTotalSteps();
      setCachedData("steps:total", result.toString());
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => {
      const cached = getCachedData<string>("steps:total");
      return cached ? BigInt(cached) : BigInt(0);
    },
  });
}

export function useGetWeeklySummary(
  weekStart: bigint | undefined,
  weekEnd: bigint | undefined,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<WeeklySummary>({
    queryKey: ["steps", "weekly", weekStart?.toString(), weekEnd?.toString()],
    queryFn: async () => {
      if (!actor || !weekStart || !weekEnd) {
        return {
          weekStart: BigInt(0),
          weekEnd: BigInt(0),
          totalSteps: BigInt(0),
          dailyBreakdown: [],
        };
      }
      const result = await actor.getWeeklySummary(weekStart, weekEnd);
      setCachedData(
        `steps:weekly:${weekStart.toString()}:${weekEnd.toString()}`,
        result,
      );
      return result;
    },
    enabled: !!actor && !!weekStart && !!weekEnd && !isFetching,
    initialData: () =>
      getCachedData<WeeklySummary>(
        `steps:weekly:${weekStart?.toString()}:${weekEnd?.toString()}`,
      ) ?? {
        weekStart: BigInt(0),
        weekEnd: BigInt(0),
        totalSteps: BigInt(0),
        dailyBreakdown: [],
      },
  });
}
