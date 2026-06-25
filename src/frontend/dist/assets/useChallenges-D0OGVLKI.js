import { e as useActor, f as useQuery, v as useQueryClient, w as useMutation, x as ue, y as isOnline, z as queueAction, C as SYNC_ACTIONS, h as createActor, D as getCachedData, E as setCachedData } from "./index-BrEJeryy.js";
function useListChallenges() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["challenges"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listChallenges();
      setCachedData("challenges", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => getCachedData("challenges") ?? []
  });
}
function useGetChallengeWithParticipants(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["challenges", id == null ? void 0 : id.toString(), "participants"],
    queryFn: async () => {
      if (!actor || !id) return null;
      const result = await actor.getChallengeWithParticipants(id);
      if (result)
        setCachedData(`challenge:${id.toString()}:participants`, result);
      return result;
    },
    enabled: !!actor && !!id && !isFetching,
    initialData: () => getCachedData(
      `challenge:${id == null ? void 0 : id.toString()}:participants`
    )
  });
}
function useCreateChallenge() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      description,
      stepGoal,
      durationDays,
      reward,
      priceUSD
    }) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.CREATE_CHALLENGE, {
            title,
            description,
            stepGoal: stepGoal.toString(),
            durationDays: durationDays.toString(),
            reward,
            priceUSD
          });
          return {
            id: BigInt(0),
            title,
            description,
            stepGoal,
            durationDays,
            reward,
            priceUSD
          };
        }
        throw new Error("Actor not available");
      }
      return actor.createChallenge(
        title,
        description,
        stepGoal,
        durationDays,
        reward,
        priceUSD,
        null
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      ue.success("Challenge created successfully");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to create challenge");
    }
  });
}
function useDeleteChallenge() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteChallenge(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      ue.success("Challenge deleted");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to delete challenge");
    }
  });
}
function useJoinChallenge() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (challengeId) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.JOIN_CHALLENGE, {
            challengeId: challengeId.toString()
          });
          return;
        }
        throw new Error("Actor not available");
      }
      return actor.joinChallenge(challengeId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      queryClient.invalidateQueries({ queryKey: ["participants"] });
      queryClient.invalidateQueries({ queryKey: ["my-challenges"] });
      ue.success("Joined challenge successfully");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to join challenge");
    }
  });
}
function useListMyChallenges() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["my-challenges"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listMyChallenges();
      setCachedData("my-challenges", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => getCachedData("my-challenges") ?? []
  });
}
export {
  useGetChallengeWithParticipants as a,
  useJoinChallenge as b,
  useListMyChallenges as c,
  useDeleteChallenge as d,
  useCreateChallenge as e,
  useListChallenges as u
};
