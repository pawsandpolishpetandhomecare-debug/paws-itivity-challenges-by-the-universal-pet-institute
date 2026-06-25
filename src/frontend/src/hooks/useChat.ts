import { createActor } from "@/backend";
import { getCachedData, isOnline, setCachedData } from "@/lib/offlineCache";
import { SYNC_ACTIONS, queueAction } from "@/lib/syncQueue";
import type { Message, PaginatedMessages } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useGetMessages(
  offset: bigint = BigInt(0),
  limit: bigint = BigInt(50),
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PaginatedMessages>({
    queryKey: ["chat", "messages", offset.toString(), limit.toString()],
    queryFn: async () => {
      if (!actor)
        return { messages: [], totalCount: BigInt(0), hasMore: false };
      const result = await actor.getMessages(offset, limit);
      setCachedData(
        `chat:messages:${offset.toString()}:${limit.toString()}`,
        result,
      );
      return result;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
    initialData: () =>
      getCachedData<PaginatedMessages>(
        `chat:messages:${offset.toString()}:${limit.toString()}`,
      ) ?? { messages: [], totalCount: BigInt(0), hasMore: false },
  });
}

export function useSendMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: string) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.SEND_MESSAGE, { content });
          return;
        }
        throw new Error("Actor not available");
      }
      return actor.sendMessage(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chat", "messages"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to send message");
    },
  });
}

export function useDeleteMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (messageId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteMessage(messageId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chat", "messages"] });
      toast.success("Message deleted");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete message");
    },
  });
}

export function useGetMessageCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["chat", "count"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      const result = await actor.getMessageCount();
      setCachedData("chat:count", result.toString());
      return result;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10000,
    initialData: () => {
      const cached = getCachedData<string>("chat:count");
      return cached ? BigInt(cached) : BigInt(0);
    },
  });
}
