import { createActor } from "@/backend";
import { getCachedData, isOnline, setCachedData } from "@/lib/offlineCache";
import { SYNC_ACTIONS, queueAction } from "@/lib/syncQueue";
import type {
  Challenge,
  ChallengeWithParticipants,
  Participant,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useListChallenges() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Challenge[]>({
    queryKey: ["challenges"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listChallenges();
      setCachedData("challenges", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => getCachedData<Challenge[]>("challenges") ?? [],
  });
}

export function useGetChallenge(id: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Challenge | null>({
    queryKey: ["challenges", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      const result = await actor.getChallenge(id);
      if (result) setCachedData(`challenge:${id.toString()}`, result);
      return result;
    },
    enabled: !!actor && !!id && !isFetching,
    initialData: () =>
      getCachedData<Challenge | null>(`challenge:${id?.toString()}`),
  });
}

export function useGetChallengeWithParticipants(id: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ChallengeWithParticipants | null>({
    queryKey: ["challenges", id?.toString(), "participants"],
    queryFn: async () => {
      if (!actor || !id) return null;
      const result = await actor.getChallengeWithParticipants(id);
      if (result)
        setCachedData(`challenge:${id.toString()}:participants`, result);
      return result;
    },
    enabled: !!actor && !!id && !isFetching,
    initialData: () =>
      getCachedData<ChallengeWithParticipants | null>(
        `challenge:${id?.toString()}:participants`,
      ),
  });
}

export function useCreateChallenge() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      description,
      stepGoal,
      durationDays,
      reward,
      priceUSD,
    }: {
      title: string;
      description: string;
      stepGoal: bigint;
      durationDays: bigint;
      reward:
        | { __kind__: "certificate"; certificate: null }
        | { __kind__: "badge"; badge: null }
        | { __kind__: "points"; points: bigint };
      priceUSD: number | null;
    }) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.CREATE_CHALLENGE, {
            title,
            description,
            stepGoal: stepGoal.toString(),
            durationDays: durationDays.toString(),
            reward,
            priceUSD,
          });
          return {
            id: BigInt(0),
            title,
            description,
            stepGoal,
            durationDays,
            reward,
            priceUSD,
          } as Challenge;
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
        null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      toast.success("Challenge created successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to create challenge");
    },
  });
}

export function useDeleteChallenge() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteChallenge(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      toast.success("Challenge deleted");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete challenge");
    },
  });
}

export function useJoinChallenge() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (challengeId: bigint) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.JOIN_CHALLENGE, {
            challengeId: challengeId.toString(),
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
      toast.success("Joined challenge successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to join challenge");
    },
  });
}

export function useUpdateProgress() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      challengeId,
      steps,
    }: { challengeId: bigint; steps: bigint }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateProgress(challengeId, steps);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      queryClient.invalidateQueries({ queryKey: ["participants"] });
      queryClient.invalidateQueries({ queryKey: ["my-challenges"] });
      queryClient.invalidateQueries({ queryKey: ["steps"] });
      toast.success("Progress updated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update progress");
    },
  });
}

export function useGetMyProgress(challengeId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Participant | null>({
    queryKey: ["participants", challengeId?.toString()],
    queryFn: async () => {
      if (!actor || !challengeId) return null;
      const result = await actor.getMyProgress(challengeId);
      if (result)
        setCachedData(`participant:${challengeId.toString()}`, result);
      return result;
    },
    enabled: !!actor && !!challengeId && !isFetching,
    initialData: () =>
      getCachedData<Participant | null>(
        `participant:${challengeId?.toString()}`,
      ),
  });
}

export function useListMyChallenges() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Participant[]>({
    queryKey: ["my-challenges"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listMyChallenges();
      setCachedData("my-challenges", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => getCachedData<Participant[]>("my-challenges") ?? [],
  });
}

export function useListChallengeParticipants(challengeId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Participant[]>({
    queryKey: ["challenges", challengeId?.toString(), "participants-list"],
    queryFn: async () => {
      if (!actor || !challengeId) return [];
      const result = await actor.listChallengeParticipants(challengeId);
      setCachedData(
        `challenge:${challengeId.toString()}:participants-list`,
        result,
      );
      return result;
    },
    enabled: !!actor && !!challengeId && !isFetching,
    initialData: () =>
      getCachedData<Participant[]>(
        `challenge:${challengeId?.toString()}:participants-list`,
      ) ?? [],
  });
}
