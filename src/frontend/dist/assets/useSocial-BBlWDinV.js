import { e as useActor, f as useQuery, v as useQueryClient, w as useMutation, x as ue, y as isOnline, z as queueAction, C as SYNC_ACTIONS, h as createActor, D as getCachedData, E as setCachedData } from "./index-BrEJeryy.js";
function getActorMethods(actor) {
  return {
    followUser: actor.followUser,
    unfollowUser: actor.unfollowUser,
    isFollowing: actor.isFollowing,
    getFollowerCount: actor.getFollowerCount,
    getFollowingCount: actor.getFollowingCount,
    getFollowers: actor.getFollowers,
    getFollowing: actor.getFollowing,
    getMyFeed: actor.getMyFeed,
    getUserFeed: actor.getUserFeed,
    recordActivity: actor.recordActivity
  };
}
function toPrincipal(userId) {
  return userId;
}
function useUnfollowUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId) => {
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
      ue.success("User unfollowed");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to unfollow user");
    }
  });
}
function useGetFollowerCount(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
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
      const cached = getCachedData(`social:followers:${userId}`);
      return cached ? BigInt(cached) : BigInt(0);
    }
  });
}
function useGetFollowingCount(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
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
      const cached = getCachedData(`social:following:${userId}`);
      return cached ? BigInt(cached) : BigInt(0);
    }
  });
}
function useGetFollowers(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["social", "followers-list", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      const methods = getActorMethods(actor);
      const result = await methods.getFollowers(toPrincipal(userId));
      setCachedData(`social:followers-list:${userId}`, result);
      return result;
    },
    enabled: !!actor && !!userId && !isFetching,
    initialData: () => getCachedData(`social:followers-list:${userId}`) ?? []
  });
}
function useGetFollowing(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["social", "following-list", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      const methods = getActorMethods(actor);
      const result = await methods.getFollowing(toPrincipal(userId));
      setCachedData(`social:following-list:${userId}`, result);
      return result;
    },
    enabled: !!actor && !!userId && !isFetching,
    initialData: () => getCachedData(`social:following-list:${userId}`) ?? []
  });
}
function useGetMyFeed(offset = BigInt(0), limit = BigInt(50)) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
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
    refetchInterval: 3e4,
    initialData: () => getCachedData(
      `feed:my:${offset.toString()}:${limit.toString()}`
    ) ?? { activities: [], hasMore: false, totalCount: BigInt(0) }
  });
}
export {
  useGetFollowingCount as a,
  useGetFollowers as b,
  useGetFollowing as c,
  useUnfollowUser as d,
  useGetMyFeed as e,
  useGetFollowerCount as u
};
