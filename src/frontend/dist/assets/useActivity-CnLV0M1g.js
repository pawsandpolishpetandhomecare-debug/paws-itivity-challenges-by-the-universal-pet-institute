import { d as createLucideIcon, e as useActor, f as useQuery, v as useQueryClient, w as useMutation, x as ue, y as isOnline, z as queueAction, C as SYNC_ACTIONS, h as createActor, D as getCachedData, E as setCachedData } from "./index-BrEJeryy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
function useAddActivityEntry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      activityName,
      metricType,
      metricValue,
      dateKey
    }) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.LOG_ACTIVITY, {
            activityName,
            metricType,
            metricValue: metricValue.toString(),
            dateKey: dateKey.toString()
          });
          return;
        }
        throw new Error("Actor not available");
      }
      return actor.addActivityEntry(
        activityName,
        metricType,
        metricValue,
        dateKey
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activity-entries"] });
      queryClient.invalidateQueries({ queryKey: ["activity-totals"] });
      queryClient.invalidateQueries({ queryKey: ["total-activity"] });
      ue.success("Activity recorded successfully!");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to record activity");
    }
  });
}
function useGetMyActivityEntries() {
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
    initialData: () => getCachedData("activity-entries") ?? []
  });
}
function useGetAllMyActivityTotals() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["activity", "totals"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getAllMyActivityTotals();
      setCachedData("activity:totals", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => getCachedData("activity:totals") ?? []
  });
}
export {
  Calendar as C,
  useGetMyActivityEntries as a,
  useAddActivityEntry as b,
  useGetAllMyActivityTotals as u
};
