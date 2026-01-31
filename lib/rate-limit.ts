/**
 * Rate Limiting Utility
 * Protects API endpoints from abuse and cost overruns
 * 
 * Uses in-memory store for development, can be upgraded to Redis/Upstash for production
 */

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetAt: number;
  };
}

// In-memory store (for development/single-instance)
// For production with multiple instances, use Redis/Upstash
const store: RateLimitStore = {};

interface RateLimitConfig {
  maxRequests: number;
  windowMs: number; // Time window in milliseconds
}

interface RateLimitResult {
  success: boolean;
  remaining: number;
  resetAt: number;
  limit: number;
}

/**
 * Check if request should be rate limited
 * @param identifier - Unique identifier (userId, IP, etc.)
 * @param config - Rate limit configuration
 * @returns Rate limit result
 */
export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now();
  const key = identifier;
  const record = store[key];

  // If no record or window expired, create new record
  if (!record || now > record.resetAt) {
    store[key] = {
      count: 1,
      resetAt: now + config.windowMs,
    };

    return {
      success: true,
      remaining: config.maxRequests - 1,
      resetAt: now + config.windowMs,
      limit: config.maxRequests,
    };
  }

  // If limit exceeded
  if (record.count >= config.maxRequests) {
    return {
      success: false,
      remaining: 0,
      resetAt: record.resetAt,
      limit: config.maxRequests,
    };
  }

  // Increment count
  record.count++;

  return {
    success: true,
    remaining: config.maxRequests - record.count,
    resetAt: record.resetAt,
    limit: config.maxRequests,
  };
}

/**
 * Clean up expired entries (call periodically)
 */
export function cleanupRateLimitStore(): void {
  const now = Date.now();
  Object.keys(store).forEach((key) => {
    if (store[key].resetAt < now) {
      delete store[key];
    }
  });
}

// Cleanup every 5 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(cleanupRateLimitStore, 5 * 60 * 1000);
}

/**
 * Predefined rate limit configurations
 */
export const RATE_LIMITS = {
  // Stability AI endpoint - 10 requests per minute per user
  STABILITY_AI: {
    maxRequests: 10,
    windowMs: 60 * 1000, // 1 minute
  },
  // Agent run endpoint - 5 requests per minute
  AGENT_RUN: {
    maxRequests: 5,
    windowMs: 60 * 1000, // 1 minute
  },
  // Generate endpoint - 15 requests per minute
  GENERATE: {
    maxRequests: 15,
    windowMs: 60 * 1000, // 1 minute
  },
  // Image upload - 20 requests per minute
  IMAGE_UPLOAD: {
    maxRequests: 20,
    windowMs: 60 * 1000, // 1 minute
  },
} as const;

/**
 * Get identifier from request (userId or IP)
 */
export function getRateLimitIdentifier(request: Request, userId?: string): string {
  // Prefer userId if available (more accurate)
  if (userId) {
    return `user:${userId}`;
  }

  // Fallback to IP address
  // Note: In production behind proxy, use X-Forwarded-For header
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const ip = forwardedFor?.split(',')[0] || realIp || 'unknown';

  return `ip:${ip}`;
}
