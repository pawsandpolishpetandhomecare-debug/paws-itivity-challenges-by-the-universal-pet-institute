import { e as useActor, f as useQuery, v as useQueryClient, w as useMutation, x as ue, y as isOnline, z as queueAction, C as SYNC_ACTIONS, h as createActor, D as getCachedData, E as setCachedData } from "./index-BrEJeryy.js";
function useAddSteps() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      dateKey,
      steps
    }) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.LOG_STEPS, {
            dateKey: dateKey.toString(),
            steps: steps.toString()
          });
          return;
        }
        throw new Error("Actor not available");
      }
      return actor.addSteps(dateKey, steps);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["steps"] });
      ue.success("Steps recorded successfully");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to record steps");
    }
  });
}
function useGetStepsForDateRange(startDate, endDate) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["steps", "range", startDate == null ? void 0 : startDate.toString(), endDate == null ? void 0 : endDate.toString()],
    queryFn: async () => {
      if (!actor || !startDate || !endDate) return [];
      const result = await actor.getStepsForDateRange(startDate, endDate);
      setCachedData(
        `steps:range:${startDate.toString()}:${endDate.toString()}`,
        result
      );
      return result;
    },
    enabled: !!actor && !!startDate && !!endDate && !isFetching,
    initialData: () => getCachedData(
      `steps:range:${startDate == null ? void 0 : startDate.toString()}:${endDate == null ? void 0 : endDate.toString()}`
    ) ?? []
  });
}
function useGetTotalSteps() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["steps", "total"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      const result = await actor.getTotalSteps();
      setCachedData("steps:total", result.toString());
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => {
      const cached = getCachedData("steps:total");
      return cached ? BigInt(cached) : BigInt(0);
    }
  });
}
export {
  useGetStepsForDateRange as a,
  useAddSteps as b,
  useGetTotalSteps as u
};
