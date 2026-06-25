import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LeaderboardEntry {
    medal?: Variant_bronze_gold_silver;
    username: string;
    progressPercentage: bigint;
    userId: Principal;
    rank: bigint;
    stepCount: bigint;
    avatar?: string;
}
export interface EmailPreferences {
    challengeInvitation: boolean;
    newFollower: boolean;
    milestoneReached: boolean;
    challengeCompletion: boolean;
}
export type ChallengeId = bigint;
export interface ActivityTotal {
    activityName: string;
    totalMetricValue: bigint;
    metricType: MetricType;
}
export type ActivityType = {
    __kind__: "challengeCompleted";
    challengeCompleted: {
        challengeId: bigint;
        challengeTitle: string;
    };
} | {
    __kind__: "stepsAdded";
    stepsAdded: {
        dateKey: bigint;
        steps: bigint;
    };
} | {
    __kind__: "challengeJoined";
    challengeJoined: {
        challengeId: bigint;
        challengeTitle: string;
    };
} | {
    __kind__: "achievementEarned";
    achievementEarned: {
        achievementName: string;
    };
};
export interface PaymentSummary {
    totalRevenueUSD: number;
    pendingPayments: bigint;
    totalPayments: bigint;
    failedPayments: bigint;
    completedPayments: bigint;
    refundedPayments: bigint;
}
export interface Challenge {
    id: ChallengeId;
    categoryId?: CategoryId;
    durationDays: bigint;
    status: ChallengeStatus;
    reward: RewardType;
    title: string;
    createdAt: bigint;
    createdBy: Principal;
    description: string;
    stepGoal: bigint;
    priceUSD?: number;
}
export interface WeeklySummary {
    weekEnd: bigint;
    totalSteps: bigint;
    dailyBreakdown: Array<StepSummary>;
    weekStart: bigint;
}
export interface FeedResult {
    hasMore: boolean;
    activities: Array<Activity>;
}
export interface StepEntry {
    dateKey: bigint;
    userId: Principal;
    recordedAt: bigint;
    steps: bigint;
}
export interface PaginatedMessages {
    hasMore: boolean;
    messages: Array<Message>;
    totalCount: bigint;
}
export interface Category {
    id: CategoryId;
    sortOrder: bigint;
    icon: string;
    name: string;
    createdAt: bigint;
    color: string;
    description: string;
    isActive: boolean;
}
export type RewardType = {
    __kind__: "certificate";
    certificate: null;
} | {
    __kind__: "badge";
    badge: null;
} | {
    __kind__: "points";
    points: bigint;
};
export interface Participant {
    status: ParticipantStatus;
    completedAt?: bigint;
    userId: Principal;
    joinedAt: bigint;
    challengeId: ChallengeId;
    currentSteps: bigint;
}
export interface StepSummary {
    dateKey: bigint;
    steps: bigint;
}
export interface User {
    id: Principal;
    role: Role;
    profile: UserProfile;
}
export interface ChallengeWithParticipants {
    participants: Array<Participant>;
    challenge: Challenge;
    participantCount: bigint;
}
export interface Payment {
    id: PaymentId;
    status: PaymentStatus;
    completedAt?: bigint;
    userId: Principal;
    createdAt: bigint;
    challengeId: ChallengeId;
    amountUSD: number;
    stripeSessionId?: string;
}
export interface PaginatedNotifications {
    hasMore: boolean;
    notifications: Array<Notification>;
    totalCount: bigint;
}
export interface FollowEntry {
    followingId: Principal;
    createdAt: bigint;
    followerId: Principal;
}
export interface Leaderboard {
    totalParticipants: bigint;
    entries: Array<LeaderboardEntry>;
    challengeId: bigint;
}
export interface Activity {
    id: ActivityId;
    activityType: ActivityType;
    username: string;
    userId: Principal;
    createdAt: bigint;
    avatar?: string;
}
export type PaymentId = bigint;
export type NotificationId = bigint;
export interface Notification {
    id: NotificationId;
    title: string;
    userId: Principal;
    notificationType: NotificationType;
    createdAt: bigint;
    read: boolean;
    message: string;
}
export interface Message {
    id: MessageId;
    content: string;
    createdAt: bigint;
    senderUsername: string;
    senderAvatar?: string;
    senderId: Principal;
}
export type MessageId = bigint;
export type CategoryId = bigint;
export type ActivityId = bigint;
export interface UserProfile {
    id: Principal;
    bio: string;
    username: string;
    createdAt: bigint;
    challengesCompleted: bigint;
    totalSteps: bigint;
    avatar?: string;
}
export interface ActivityEntry {
    activityName: string;
    dateKey: bigint;
    metricValue: bigint;
    userId: Principal;
    recordedAt: bigint;
    metricType: MetricType;
}
export enum ChallengeStatus {
    active = "active",
    cancelled = "cancelled",
    completed = "completed"
}
export enum MetricType {
    miles = "miles",
    calories = "calories",
    reps = "reps",
    minutes = "minutes"
}
export enum NotificationType {
    mentionInChat = "mentionInChat",
    challengeCompleted = "challengeCompleted",
    newFollower = "newFollower",
    milestoneReached = "milestoneReached",
    challengeJoined = "challengeJoined"
}
export enum ParticipantStatus {
    completed = "completed",
    joined = "joined",
    inProgress = "inProgress"
}
export enum PaymentStatus {
    pending = "pending",
    completed = "completed",
    refunded = "refunded",
    failed = "failed"
}
export enum Role {
    admin = "admin",
    super_admin = "super_admin",
    user = "user"
}
export enum Variant_bronze_gold_silver {
    bronze = "bronze",
    gold = "gold",
    silver = "silver"
}
export interface backendInterface {
    addActivityEntry(activityName: string, metricType: MetricType, metricValue: bigint, dateKey: bigint): Promise<ActivityEntry>;
    addSteps(dateKey: bigint, steps: bigint): Promise<StepEntry>;
    confirmPayment(paymentId: PaymentId, stripeSessionId: string): Promise<Payment | null>;
    createCategory(name: string, description: string, color: string, icon: string, sortOrder: bigint): Promise<Category>;
    createChallenge(title: string, description: string, stepGoal: bigint, durationDays: bigint, reward: RewardType, priceUSD: number | null, categoryId: ChallengeId | null): Promise<Challenge>;
    createNotification(userId: Principal, notificationType: NotificationType, title: string, message: string): Promise<Notification>;
    createPaymentForChallenge(challengeId: ChallengeId, amountUSD: number): Promise<Payment>;
    deleteCategory(id: CategoryId): Promise<boolean>;
    deleteChallenge(id: ChallengeId): Promise<boolean>;
    deleteMessage(messageId: MessageId): Promise<boolean>;
    demoteUser(userId: Principal): Promise<User>;
    followUser(userId: Principal): Promise<FollowEntry>;
    getAllMyActivityTotals(): Promise<Array<ActivityTotal>>;
    getAllPayments(): Promise<Array<Payment>>;
    getCategory(id: CategoryId): Promise<Category | null>;
    getChallenge(id: ChallengeId): Promise<Challenge | null>;
    getChallengePayments(challengeId: ChallengeId): Promise<Array<Payment>>;
    getChallengeWithParticipants(id: ChallengeId): Promise<ChallengeWithParticipants | null>;
    getFollowerCount(userId: Principal): Promise<bigint>;
    getFollowers(userId: Principal): Promise<Array<Principal>>;
    getFollowing(userId: Principal): Promise<Array<Principal>>;
    getFollowingCount(userId: Principal): Promise<bigint>;
    getLeaderboard(challengeId: ChallengeId): Promise<Leaderboard | null>;
    getLeaderboardTop3(challengeId: ChallengeId): Promise<Array<LeaderboardEntry> | null>;
    getMe(): Promise<User | null>;
    getMessageCount(): Promise<bigint>;
    getMessages(offset: bigint, limit: bigint): Promise<PaginatedMessages>;
    getMyActivityEntries(): Promise<Array<ActivityEntry>>;
    getMyEmailPreferences(): Promise<EmailPreferences>;
    getMyFeed(offset: bigint, limit: bigint): Promise<FeedResult>;
    getMyNotifications(offset: bigint, limit: bigint): Promise<PaginatedNotifications>;
    getMyPaymentHistory(): Promise<Array<Payment>>;
    getMyProfile(): Promise<User | null>;
    getMyProgress(challengeId: ChallengeId): Promise<Participant | null>;
    getPayment(paymentId: PaymentId): Promise<Payment | null>;
    getPaymentSummary(): Promise<PaymentSummary>;
    getStepsForDate(dateKey: bigint): Promise<StepEntry | null>;
    getStepsForDateRange(startDate: bigint, endDate: bigint): Promise<Array<StepSummary>>;
    getTotalActivityByName(activityName: string): Promise<bigint>;
    getTotalSteps(): Promise<bigint>;
    getUnreadNotificationCount(): Promise<bigint>;
    getUser(id: Principal): Promise<User | null>;
    getUserFeed(userId: Principal, offset: bigint, limit: bigint): Promise<FeedResult>;
    getUserProfile(userId: Principal): Promise<User | null>;
    getWeeklySummary(weekStart: bigint, weekEnd: bigint): Promise<WeeklySummary>;
    hasPaidForChallenge(challengeId: ChallengeId): Promise<boolean>;
    isFollowing(userId: Principal): Promise<boolean>;
    joinChallenge(challengeId: ChallengeId): Promise<Participant>;
    listActiveCategories(): Promise<Array<Category>>;
    listCategories(): Promise<Array<Category>>;
    listChallengeParticipants(challengeId: ChallengeId): Promise<Array<Participant>>;
    listChallenges(): Promise<Array<Challenge>>;
    listChallengesByCategory(categoryId: ChallengeId): Promise<Array<Challenge>>;
    listMyChallenges(): Promise<Array<Participant>>;
    listUsers(): Promise<Array<User>>;
    markAllNotificationsAsRead(): Promise<bigint>;
    markNotificationAsRead(notificationId: NotificationId): Promise<Notification | null>;
    promoteUser(userId: Principal): Promise<User>;
    recordActivity(username: string, avatar: string | null, activityType: ActivityType): Promise<Activity>;
    register(username: string): Promise<User>;
    sendMessage(content: string): Promise<Message>;
    unfollowUser(userId: Principal): Promise<boolean>;
    updateCategory(id: CategoryId, name: string | null, description: string | null, color: string | null, icon: string | null, sortOrder: bigint | null, isActive: boolean | null): Promise<Category | null>;
    updateMyEmailPreferences(challengeInvitation: boolean | null, challengeCompletion: boolean | null, milestoneReached: boolean | null, newFollower: boolean | null): Promise<EmailPreferences>;
    updateMyProfile(username: string | null, bio: string | null, avatar: string | null): Promise<User>;
    updateProgress(challengeId: ChallengeId, steps: bigint): Promise<Participant | null>;
    whoami(): Promise<Principal>;
}
