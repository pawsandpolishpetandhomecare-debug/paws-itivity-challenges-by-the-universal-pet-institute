import { createActor } from "@/backend";
import { getCachedData, isOnline, setCachedData } from "@/lib/offlineCache";
import { SYNC_ACTIONS, queueAction } from "@/lib/syncQueue";
import type { User } from "@/types";
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useAuth() {
  const { login, clear, isAuthenticated, isLoggingIn, loginStatus } =
    useInternetIdentity();
  return { login, clear, isAuthenticated, isLoggingIn, loginStatus };
}

export function useGetMe() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<User | null>({
    queryKey: ["auth", "me"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getMe();
      if (result) setCachedData("auth:me", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
    initialData: () => getCachedData<User | null>("auth:me"),
  });
}

export function useRegister() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (username: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.register(username);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["auth", "me"], data);
      setCachedData("auth:me", data);
      toast.success(
        "Welcome to Paws-itivity Challenges by The Universal Pet Institute!",
      );
    },
    onError: (error: Error) => {
      toast.error(error.message || "Registration failed");
    },
  });
}

export function useUpdateProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      username,
      bio,
      avatar,
    }: {
      username: string | null;
      bio: string | null;
      avatar: string | null;
    }) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.UPDATE_PROFILE, { username, bio, avatar });
          return {
            id: { toText: () => "" } as unknown as Principal,
            role: "user",
            profile: {
              id: { toText: () => "" } as unknown as Principal,
              username: username || "",
              bio: bio || "",
              avatar,
              totalSteps: BigInt(0),
              challengesCompleted: BigInt(0),
              createdAt: BigInt(0),
            },
          } as User;
        }
        throw new Error("Actor not available");
      }
      return actor.updateMyProfile(username, bio, avatar);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["auth", "me"], data);
      setCachedData("auth:me", data);
      toast.success("Profile updated successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update profile");
    },
  });
}

export function useGetUser(id: string | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<User | null>({
    queryKey: ["auth", "user", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      const principal = {
        toText: () => id,
        __principal__: true,
      } as unknown as Principal;
      const result = await actor.getUser(principal);
      if (result) setCachedData(`auth:user:${id}`, result);
      return result;
    },
    enabled: !!actor && !!id && !isFetching,
    initialData: () => getCachedData<User | null>(`auth:user:${id}`),
  });
}

export function useListUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<User[]>({
    queryKey: ["auth", "users"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listUsers();
      setCachedData("auth:users", result);
      return result;
    },
    enabled: !!actor && !isFetching,
    initialData: () => getCachedData<User[]>("auth:users") ?? [],
  });
}

export function usePromoteUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Actor not available");
      const principal = {
        toText: () => userId,
        __principal__: true,
      } as unknown as Principal;
      return actor.promoteUser(principal);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth", "users"] });
      toast.success("User promoted to admin");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to promote user");
    },
  });
}

export function useDemoteUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Actor not available");
      const principal = {
        toText: () => userId,
        __principal__: true,
      } as unknown as Principal;
      return actor.demoteUser(principal);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth", "users"] });
      toast.success("User demoted to regular user");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to demote user");
    },
  });
}
