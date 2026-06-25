import { createActor } from "@/backend";
import type { LeaderboardEntry } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getActorMethods(actor: any) {
  return {
    getLeaderboard: actor.getLeaderboard as (
      challengeId: bigint,
    ) => Promise<LeaderboardEntry[]>,
    getLeaderboardTop3: actor.getLeaderboardTop3 as (
      challengeId: bigint,
    ) => Promise<LeaderboardEntry[]>,
  };
}

export function useGetLeaderboard(challengeId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LeaderboardEntry[]>({
    queryKey: ["leaderboard", challengeId?.toString()],
    queryFn: async () => {
      if (!actor || !challengeId) return [];
      const methods = getActorMethods(actor);
      return methods.getLeaderboard(challengeId);
    },
    enabled: !!actor && !!challengeId && !isFetching,
    refetchInterval: 30000,
  });
}

export function useGetLeaderboardTop3(challengeId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LeaderboardEntry[]>({
    queryKey: ["leaderboard", challengeId?.toString(), "top3"],
    queryFn: async () => {
      if (!actor || !challengeId) return [];
      const methods = getActorMethods(actor);
      return methods.getLeaderboardTop3(challengeId);
    },
    enabled: !!actor && !!challengeId && !isFetching,
    refetchInterval: 30000,
  });
}
