import type { MetricType } from "@/backend";

interface QueuedAction {
  id: string;
  type: string;
  payload: unknown;
  timestamp: number;
  retryCount: number;
}

const QUEUE_KEY = "pawsitivity-sync-queue";
const MAX_RETRIES = 3;

function getQueue(): QueuedAction[] {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveQueue(queue: QueuedAction[]): void {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export function queueAction(type: string, payload: unknown): string {
  const queue = getQueue();
  const action: QueuedAction = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    type,
    payload,
    timestamp: Date.now(),
    retryCount: 0,
  };
  queue.push(action);
  saveQueue(queue);
  return action.id;
}

export function removeAction(id: string): void {
  const queue = getQueue().filter((a) => a.id !== id);
  saveQueue(queue);
}

export function getPendingActions(): QueuedAction[] {
  return getQueue();
}

export function getPendingActionsByType(type: string): QueuedAction[] {
  return getQueue().filter((a) => a.type === type);
}

export function clearQueue(): void {
  localStorage.removeItem(QUEUE_KEY);
}

export function incrementRetry(id: string): boolean {
  const queue = getQueue();
  const action = queue.find((a) => a.id === id);
  if (!action) return false;

  action.retryCount += 1;
  if (action.retryCount >= MAX_RETRIES) {
    saveQueue(queue.filter((a) => a.id !== id));
    return false;
  }

  saveQueue(queue);
  return true;
}

// Action type constants
export const SYNC_ACTIONS = {
  JOIN_CHALLENGE: "join_challenge",
  LEAVE_CHALLENGE: "leave_challenge",
  LOG_STEPS: "log_steps",
  LOG_ACTIVITY: "log_activity",
  SEND_MESSAGE: "send_message",
  FOLLOW_USER: "follow_user",
  UNFOLLOW_USER: "unfollow_user",
  UPDATE_PROFILE: "update_profile",
  CREATE_CHALLENGE: "create_challenge",
} as const;

import type { backendInterface } from "@/backend";

// Replay a queued action against the backend actor
async function replayAction(
  actor: backendInterface,
  action: QueuedAction,
): Promise<void> {
  switch (action.type) {
    case SYNC_ACTIONS.JOIN_CHALLENGE: {
      const { challengeId } = action.payload as { challengeId: string };
      await actor.joinChallenge(BigInt(challengeId));
      break;
    }
    case SYNC_ACTIONS.LEAVE_CHALLENGE: {
      // No direct leave challenge method; handled by delete participation if exists
      break;
    }
    case SYNC_ACTIONS.LOG_STEPS: {
      const { dateKey, steps } = action.payload as {
        dateKey: string;
        steps: string;
      };
      await actor.addSteps(BigInt(dateKey), BigInt(steps));
      break;
    }
    case SYNC_ACTIONS.LOG_ACTIVITY: {
      const { activityName, metricType, metricValue, dateKey } =
        action.payload as {
          activityName: string;
          metricType: string;
          metricValue: string;
          dateKey: string;
        };
      await actor.addActivityEntry(
        activityName,
        metricType as MetricType,
        BigInt(metricValue),
        BigInt(dateKey),
      );
      break;
    }
    case SYNC_ACTIONS.SEND_MESSAGE: {
      const { content } = action.payload as { content: string };
      await actor.sendMessage(content);
      break;
    }
    case SYNC_ACTIONS.FOLLOW_USER: {
      const { userId } = action.payload as { userId: string };
      await actor.followUser({
        toText: () => userId,
        __principal__: true,
      } as unknown as import("@icp-sdk/core/principal").Principal);
      break;
    }
    case SYNC_ACTIONS.UNFOLLOW_USER: {
      const { userId } = action.payload as { userId: string };
      await actor.unfollowUser({
        toText: () => userId,
        __principal__: true,
      } as unknown as import("@icp-sdk/core/principal").Principal);
      break;
    }
    case SYNC_ACTIONS.UPDATE_PROFILE: {
      const { username, bio, avatar } = action.payload as {
        username: string | null;
        bio: string | null;
        avatar: string | null;
      };
      await actor.updateMyProfile(username, bio, avatar);
      break;
    }
    case SYNC_ACTIONS.CREATE_CHALLENGE: {
      const { title, description, stepGoal, durationDays, reward, priceUSD } =
        action.payload as {
          title: string;
          description: string;
          stepGoal: string;
          durationDays: string;
          reward: {
            __kind__: "certificate" | "badge" | "points";
            certificate?: null;
            badge?: null;
            points?: string;
          };
          priceUSD: number | null;
        };
      const rewardTyped:
        | {
            __kind__: "certificate";
            certificate: null;
          }
        | {
            __kind__: "badge";
            badge: null;
          }
        | {
            __kind__: "points";
            points: bigint;
          } =
        reward.__kind__ === "points"
          ? { __kind__: "points", points: BigInt(reward.points || 0) }
          : reward.__kind__ === "badge"
            ? { __kind__: "badge", badge: null }
            : { __kind__: "certificate", certificate: null };
      await actor.createChallenge(
        title,
        description,
        BigInt(stepGoal),
        BigInt(durationDays),
        rewardTyped,
        priceUSD,
        null,
      );
      break;
    }
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

export async function processSyncQueue(
  actor: backendInterface,
): Promise<{ success: number; failed: number }> {
  const queue = getPendingActions();
  let success = 0;
  let failed = 0;

  for (const action of queue) {
    try {
      await replayAction(actor, action);
      removeAction(action.id);
      success++;
    } catch {
      if (!incrementRetry(action.id)) {
        failed++;
      }
    }
  }

  setSyncStatus({
    lastSyncAt: Date.now(),
    pendingCount: getPendingActions().length,
    isSyncing: false,
    lastError: failed > 0 ? `${failed} actions failed` : null,
  });

  return { success, failed };
}

// Sync status tracking
const SYNC_STATUS_KEY = "pawsitivity-sync-status";

interface SyncStatus {
  lastSyncAt: number | null;
  pendingCount: number;
  isSyncing: boolean;
  lastError: string | null;
}

export function getSyncStatus(): SyncStatus {
  try {
    const raw = localStorage.getItem(SYNC_STATUS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    lastSyncAt: null,
    pendingCount: 0,
    isSyncing: false,
    lastError: null,
  };
}

export function setSyncStatus(status: Partial<SyncStatus>): void {
  const current = getSyncStatus();
  localStorage.setItem(
    SYNC_STATUS_KEY,
    JSON.stringify({ ...current, ...status }),
  );
}
