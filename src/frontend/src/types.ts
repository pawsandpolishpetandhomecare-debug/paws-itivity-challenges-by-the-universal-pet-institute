import type { Principal } from "@icp-sdk/core/principal";

export type Role = "user" | "admin" | "super_admin";

export interface UserProfile {
  id: Principal;
  username: string;
  bio: string;
  avatar?: string;
  totalSteps: bigint;
  challengesCompleted: bigint;
  createdAt: bigint;
}

export interface User {
  id: Principal;
  role: Role;
  profile: UserProfile;
}

export type MetricType = "miles" | "calories" | "reps" | "minutes";

export interface ActivityEntry {
  userId: Principal;
  activityName: string;
  metricType: MetricType;
  metricValue: bigint;
  dateKey: bigint;
  recordedAt: bigint;
}

export interface ActivityTotal {
  activityName: string;
  totalMetricValue: bigint;
  metricType: MetricType;
}

export type ChallengeStatus = "active" | "completed" | "cancelled";

export type RewardType =
  | { __kind__: "certificate"; certificate: null }
  | { __kind__: "badge"; badge: null }
  | { __kind__: "points"; points: bigint };

export interface Challenge {
  id: bigint;
  title: string;
  description: string;
  stepGoal: bigint;
  durationDays: bigint;
  reward: RewardType;
  priceUSD?: number;
  createdBy: Principal;
  createdAt: bigint;
  status: ChallengeStatus;
  categoryId?: bigint;
}

export type ParticipantStatus = "joined" | "inProgress" | "completed";

export interface Participant {
  userId: Principal;
  challengeId: bigint;
  currentSteps: bigint;
  status: ParticipantStatus;
  joinedAt: bigint;
  completedAt?: bigint;
}

export interface ChallengeWithParticipants {
  challenge: Challenge;
  participants: Participant[];
  participantCount: bigint;
}

export interface StepEntry {
  userId: Principal;
  dateKey: bigint;
  steps: bigint;
  recordedAt: bigint;
}

export interface StepSummary {
  dateKey: bigint;
  steps: bigint;
}

export interface WeeklySummary {
  weekStart: bigint;
  weekEnd: bigint;
  totalSteps: bigint;
  dailyBreakdown: StepSummary[];
}

export interface Message {
  id: bigint;
  senderId: Principal;
  senderUsername: string;
  senderAvatar?: string;
  content: string;
  createdAt: bigint;
}

export interface PaginatedMessages {
  messages: Message[];
  totalCount: bigint;
  hasMore: boolean;
}

export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";

export interface Payment {
  id: bigint;
  userId: Principal;
  challengeId: bigint;
  amountUSD: number;
  status: PaymentStatus;
  stripeSessionId?: string;
  createdAt: bigint;
  completedAt?: bigint;
}

export interface PaymentSummary {
  totalPayments: bigint;
  totalRevenueUSD: number;
  completedPayments: bigint;
  pendingPayments: bigint;
  failedPayments: bigint;
  refundedPayments: bigint;
}

export interface UserPaymentHistory {
  userId: Principal;
  payments: Payment[];
  totalSpentUSD: number;
}

// New backend types
export interface Category {
  id: bigint;
  name: string;
  description: string;
  icon?: string;
  color?: string;
  isActive: boolean;
  createdAt: bigint;
}

export interface LeaderboardEntry {
  userId: Principal;
  username: string;
  avatar?: string;
  score: bigint;
  rank: number;
}

export type NotificationType =
  | "challenge"
  | "social"
  | "system"
  | "achievement";

export interface Notification {
  id: bigint;
  userId: Principal;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: bigint;
  relatedId?: bigint;
}

export interface EmailPreferences {
  userId: Principal;
  challengeUpdates: boolean;
  socialActivity: boolean;
  systemAnnouncements: boolean;
  achievementAlerts: boolean;
  digestFrequency: "daily" | "weekly" | "never";
}

export interface FollowEntry {
  followerId: Principal;
  followingId: Principal;
  createdAt: bigint;
}

export type ActivityType =
  | "steps"
  | "challenge_joined"
  | "challenge_completed"
  | "follow"
  | "achievement";

export interface Activity {
  id: bigint;
  userId: Principal;
  username: string;
  avatar?: string;
  type: ActivityType;
  description: string;
  createdAt: bigint;
  relatedId?: bigint;
  metadata?: Record<string, string>;
}

export interface FeedResult {
  activities: Activity[];
  hasMore: boolean;
  totalCount: bigint;
}

export function isAdmin(user: User | null): boolean {
  if (!user) return false;
  return user.role === "admin" || user.role === "super_admin";
}

export function isSuperAdmin(user: User | null): boolean {
  if (!user) return false;
  return user.role === "super_admin";
}

export function canManageRoles(
  currentUser: User | null,
  targetUser: User | null,
): boolean {
  if (!currentUser || !targetUser) return false;
  if (currentUser.role === "super_admin") return true;
  if (currentUser.role === "admin" && targetUser.role === "user") return true;
  return false;
}

export function formatDate(timestamp: bigint): string {
  const date = new Date(Number(timestamp) / 1_000_000);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(timestamp: bigint): string {
  const date = new Date(Number(timestamp) / 1_000_000);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatRelativeTime(timestamp: bigint): string {
  const now = Date.now();
  const then = Number(timestamp) / 1_000_000;
  const diffMs = now - then;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffDay > 0) return `${diffDay}d ago`;
  if (diffHour > 0) return `${diffHour}h ago`;
  if (diffMin > 0) return `${diffMin}m ago`;
  return "Just now";
}

export function getDateKey(date: Date = new Date()): bigint {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return BigInt(`${year}${month}${day}`);
}

export function getRewardLabel(reward: RewardType): string {
  switch (reward.__kind__) {
    case "certificate":
      return "Certificate";
    case "badge":
      return "Badge";
    case "points":
      return `${reward.points.toString()} Points`;
    default:
      return "Unknown";
  }
}

export function getStatusColor(
  status: ChallengeStatus | ParticipantStatus | PaymentStatus,
): string {
  switch (status) {
    case "active":
    case "inProgress":
    case "completed":
      return "bg-success text-success-foreground";
    case "joined":
      return "bg-primary text-primary-foreground";
    case "pending":
      return "bg-warning text-warning-foreground";
    case "cancelled":
    case "failed":
      return "bg-destructive text-destructive-foreground";
    case "refunded":
      return "bg-muted text-muted-foreground";
    default:
      return "bg-secondary text-secondary-foreground";
  }
}

export function getRoleColor(role: Role): string {
  switch (role) {
    case "super_admin":
      return "bg-destructive text-destructive-foreground";
    case "admin":
      return "bg-warning text-warning-foreground";
    case "user":
      return "bg-secondary text-secondary-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
}

export function getRoleLabel(role: Role): string {
  switch (role) {
    case "super_admin":
      return "Super Admin";
    case "admin":
      return "Admin";
    case "user":
      return "User";
    default:
      return "Unknown";
  }
}

export function getNotificationIcon(type: NotificationType): string {
  switch (type) {
    case "challenge":
      return "trophy";
    case "social":
      return "users";
    case "achievement":
      return "award";
    default:
      return "bell";
  }
}

export function getActivityIcon(type: ActivityType): string {
  switch (type) {
    case "steps":
      return "footprints";
    case "challenge_joined":
      return "trophy";
    case "challenge_completed":
      return "award";
    case "follow":
      return "user-plus";
    case "achievement":
      return "star";
    default:
      return "activity";
  }
}
