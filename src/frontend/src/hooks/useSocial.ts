import { createActor } from "@/backend";
import { getCachedData, isOnline, setCachedData } from "@/lib/offlineCache";
import { SYNC_ACTIONS, queueAction } from "@/lib/syncQueue";
import type { Activity, FeedResult, FollowEntry } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getActorMethods(actor: any) {
  return {
    followUser: actor.followUser as (userId: string) => Promise<FollowEntry>,
    unfollowUser: actor.unfollowUser as (userId: string) => Promise<boolean>,
    isFollowing: actor.isFollowing as (userId: string) => Promise<boolean>,
    getFollowerCount: actor.getFollowerCount as (
      userId: string,
    ) => Promise<bigint>,
    getFollowingCount: actor.getFollowingCount as (
      userId: string,
    ) => Promise<bigint>,
    getFollowers: actor.getFollowers as (
      userId: string,
    ) => Promise<FollowEntry[]>,
    getFollowing: actor.getFollowing as (
      userId: string,
    ) => Promise<FollowEntry[]>,
    getMyFeed: actor.getMyFeed as (
      offset: bigint,
      limit: bigint,
    ) => Promise<FeedResult>,
    getUserFeed: actor.getUserFeed as (
      userId: string,
      offset: bigint,
      limit: bigint,
    ) => Promise<FeedResult>,
    recordActivity: actor.recordActivity as (
      type: string,
      description: string,
      relatedId: bigint | null,
      metadata: Record<string, string> | null,
    ) => Promise<Activity>,
  };
}

function toPrincipal(userId: string): string {
  return userId;
}

export function useFollowUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.FOLLOW_USER, { userId });
          return {
            followerId: { toText: () => "" } as unknown as Principal,
            followingId: { toText: () => userId } as unknown as Principal,
            createdAt: BigInt(Date.now() * 1_000_000),
          } as FollowEntry;
        }
        throw new Error("Actor not available");
      }
      const methods = getActorMethods(actor);
      return methods.followUser(toPrincipal(userId));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["social"] });
      toast.success("User followed");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to follow user");
    },
  });
}

export function useUnfollowUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.UNFOLLOW_USER, { userId });
          return true;
        }
        throw new Error("Actor not available");
      }
      const methods = getActorMethods(actor);
      return methods.unfollowUser(toPrincipal(userId));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["social"] });
      toast.success("User unfollowed");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to unfollow user");
    },
  });
}

export function useIsFollowing(userId: string | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["social", "is-following", userId],
    queryFn: async () => {
      if (!actor || !userId) return false;
      const methods = getActorMethods(actor);
      const result = await methods.isFollowing(toPrincipal(userId));
      setCachedData(`social:is-following:${userId}`, result);
      return result;
    },
    enabled: !!actor && !!userId && !isFetching,
    initialData: () =>
      getCachedData<boolean>(`social:is-following:${userId}`) ?? false,
  });
}

export function useGetFollowerCount(userId: string | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["social", "followers", userId],
    queryFn: async () => {
      if (!actor || !userId) return BigInt(0);
      const methods = getActorMethods(actor);
      const result = await methods.getFollowerCount(toPrincipal(userId));
      setCachedData(`social:followers:${userId}`, result.toString());
      return result;
    },
    enabled: !!actor && !!userId && !isFetching,
    initialData: () => {
      const cached = getCachedData<string>(`social:followers:${userId}`);
      return cached ? BigInt(cached) : BigInt(0);
    },
  });
}

export function useGetFollowingCount(userId: string | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["social", "following", userId],
    queryFn: async () => {
      if (!actor || !userId) return BigInt(0);
      const methods = getActorMethods(actor);
      const result = await methods.getFollowingCount(toPrincipal(userId));
      setCachedData(`social:following:${userId}`, result.toString());
      return result;
    },
    enabled: !!actor && !!userId && !isFetching,
    initialData: () => {
      const cached = getCachedData<string>(`social:following:${userId}`);
      return cached ? BigInt(cached) : BigInt(0);
    },
  });
}

export function useGetFollowers(userId: string | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FollowEntry[]>({
    queryKey: ["social", "followers-list", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      const methods = getActorMethods(actor);
      const result = await methods.getFollowers(toPrincipal(userId));
      setCachedData(`social:followers-list:${userId}`, result);
      return result;
    },
    enabled: !!actor && !!userId && !isFetching,
    initialData: () =>
      getCachedData<FollowEntry[]>(`social:followers-list:${userId}`) ?? [],
  });
}

export function useGetFollowing(userId: string | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FollowEntry[]>({
    queryKey: ["social", "following-list", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      const methods = getActorMethods(actor);
      const result = await methods.getFollowing(toPrincipal(userId));
      setCachedData(`social:following-list:${userId}`, result);
      return result;
    },
    enabled: !!actor && !!userId && !isFetching,
    initialData: () =>
      getCachedData<FollowEntry[]>(`social:following-list:${userId}`) ?? [],
  });
}

export function useGetMyFeed(
  offset: bigint = BigInt(0),
  limit: bigint = BigInt(50),
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FeedResult>({
    queryKey: ["feed", "my", offset.toString(), limit.toString()],
    queryFn: async () => {
      if (!actor)
        return { activities: [], hasMore: false, totalCount: BigInt(0) };
      const methods = getActorMethods(actor);
      const result = await methods.getMyFeed(offset, limit);
      setCachedData(`feed:my:${offset.toString()}:${limit.toString()}`, result);
      return result;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
    initialData: () =>
      getCachedData<FeedResult>(
        `feed:my:${offset.toString()}:${limit.toString()}`,
      ) ?? { activities: [], hasMore: false, totalCount: BigInt(0) },
  });
}

export function useGetUserFeed(
  userId: string | undefined,
  offset: bigint = BigInt(0),
  limit: bigint = BigInt(50),
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FeedResult>({
    queryKey: ["feed", "user", userId, offset.toString(), limit.toString()],
    queryFn: async () => {
      if (!actor || !userId)
        return { activities: [], hasMore: false, totalCount: BigInt(0) };
      const methods = getActorMethods(actor);
      const result = await methods.getUserFeed(
        toPrincipal(userId),
        offset,
        limit,
      );
      setCachedData(
        `feed:user:${userId}:${offset.toString()}:${limit.toString()}`,
        result,
      );
      return result;
    },
    enabled: !!actor && !!userId && !isFetching,
    initialData: () =>
      getCachedData<FeedResult>(
        `feed:user:${userId}:${offset.toString()}:${limit.toString()}`,
      ) ?? { activities: [], hasMore: false, totalCount: BigInt(0) },
  });
}

export function useRecordActivity() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      type,
      description,
      relatedId,
      metadata,
    }: {
      type:
        | "steps"
        | "challenge_joined"
        | "challenge_completed"
        | "follow"
        | "achievement";
      description: string;
      relatedId?: bigint;
      metadata?: Record<string, string>;
    }) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.recordActivity(
        type,
        description,
        relatedId || null,
        metadata || null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to record activity");
    },
  });
}
