const CACHE_KEY = "pawsitivity-offline-cache";
const CACHE_VERSION = "v1";

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  version: string;
}

function getCacheKey(key: string): string {
  return `${CACHE_KEY}:${CACHE_VERSION}:${key}`;
}

export function getCachedData<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(getCacheKey(key));
    if (!raw) return null;

    const entry: CacheEntry<T> = JSON.parse(raw);
    if (entry.version !== CACHE_VERSION) {
      localStorage.removeItem(getCacheKey(key));
      return null;
    }

    // Cache expires after 7 days
    const maxAge = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - entry.timestamp > maxAge) {
      localStorage.removeItem(getCacheKey(key));
      return null;
    }

    return entry.data;
  } catch {
    return null;
  }
}

export function setCachedData<T>(key: string, data: T): void {
  try {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      version: CACHE_VERSION,
    };
    localStorage.setItem(getCacheKey(key), JSON.stringify(entry));
  } catch {
    // Storage full — clear old entries
    clearOldCacheEntries();
    try {
      const entry: CacheEntry<T> = {
        data,
        timestamp: Date.now(),
        version: CACHE_VERSION,
      };
      localStorage.setItem(getCacheKey(key), JSON.stringify(entry));
    } catch {
      // Still can't store, silently fail
    }
  }
}

export function clearCachedData(key: string): void {
  localStorage.removeItem(getCacheKey(key));
}

export function clearAllCache(): void {
  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(`${CACHE_KEY}:`)) {
      keysToRemove.push(key);
    }
  }
  for (const key of keysToRemove) {
    localStorage.removeItem(key);
  }
}

function clearOldCacheEntries(): void {
  const now = Date.now();
  const maxAge = 7 * 24 * 60 * 60 * 1000;
  const keysToRemove: string[] = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(`${CACHE_KEY}:`)) continue;

    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const entry: CacheEntry<unknown> = JSON.parse(raw);
      if (now - entry.timestamp > maxAge) {
        keysToRemove.push(key);
      }
    } catch {
      keysToRemove.push(key);
    }
  }

  for (const key of keysToRemove) {
    localStorage.removeItem(key);
  }
}

export function isOnline(): boolean {
  return navigator.onLine;
}

// Specific cache keys for app data
export const CACHE_KEYS = {
  CHALLENGES: "challenges",
  CHALLENGE_DETAIL: (id: string) => `challenge:${id}`,
  USER_PROFILE: "user:profile",
  USER_STATS: "user:stats",
  LEADERBOARD: (challengeId: string) => `leaderboard:${challengeId}`,
  FEED: "feed",
  CHAT_CHANNELS: "chat:channels",
  CHAT_MESSAGES: (channelId: string) => `chat:messages:${channelId}`,
  STEP_DATA: (date: string) => `steps:${date}`,
  ACTIVITIES: "activities",
  FOLLOWING: "following",
  FOLLOWERS: "followers",
} as const;
