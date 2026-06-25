import { createActor } from "@/backend";
import type { Payment, PaymentSummary } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCreatePaymentForChallenge() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      challengeId,
      amountUSD,
    }: { challengeId: bigint; amountUSD: number }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createPaymentForChallenge(challengeId, amountUSD);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      toast.success("Payment initiated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to create payment");
    },
  });
}

export function useConfirmPayment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      paymentId,
      stripeSessionId,
    }: { paymentId: bigint; stripeSessionId: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.confirmPayment(paymentId, stripeSessionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      toast.success("Payment confirmed");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to confirm payment");
    },
  });
}

export function useGetPayment(paymentId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Payment | null>({
    queryKey: ["payments", paymentId?.toString()],
    queryFn: async () => {
      if (!actor || !paymentId) return null;
      return actor.getPayment(paymentId);
    },
    enabled: !!actor && !!paymentId && !isFetching,
  });
}

export function useHasPaidForChallenge(challengeId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["payments", "has-paid", challengeId?.toString()],
    queryFn: async () => {
      if (!actor || !challengeId) return false;
      return actor.hasPaidForChallenge(challengeId);
    },
    enabled: !!actor && !!challengeId && !isFetching,
  });
}

export function useGetMyPaymentHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Payment[]>({
    queryKey: ["payments", "history"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPaymentHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetChallengePayments(challengeId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Payment[]>({
    queryKey: ["payments", "challenge", challengeId?.toString()],
    queryFn: async () => {
      if (!actor || !challengeId) return [];
      return actor.getChallengePayments(challengeId);
    },
    enabled: !!actor && !!challengeId && !isFetching,
  });
}

export function useGetPaymentSummary() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PaymentSummary>({
    queryKey: ["payments", "summary"],
    queryFn: async () => {
      if (!actor) {
        return {
          totalPayments: BigInt(0),
          totalRevenueUSD: 0,
          completedPayments: BigInt(0),
          pendingPayments: BigInt(0),
          failedPayments: BigInt(0),
          refundedPayments: BigInt(0),
        };
      }
      return actor.getPaymentSummary();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllPayments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Payment[]>({
    queryKey: ["payments", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPayments();
    },
    enabled: !!actor && !isFetching,
  });
}
