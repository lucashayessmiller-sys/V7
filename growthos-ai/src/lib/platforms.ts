import { Camera, ThumbsUp, Briefcase, AtSign, Music2, type LucideIcon } from "lucide-react"

export type Platform = "instagram" | "facebook" | "linkedin" | "x" | "tiktok"

export interface PlatformDef {
  id: Platform
  label: string
  icon: LucideIcon
  badgeClass: string
  charLimit: number
  hashtagGuidance: string
  /**
   * Consumer goods & retail average engagement rate, from Hootsuite's
   * January 2025 industry benchmark report. Used to keep simulated
   * engagement numbers in a realistic range; not a live platform feed.
   */
  benchmarkEngagementRate: number
}

export const PLATFORMS: Record<Platform, PlatformDef> = {
  instagram: { id: "instagram", label: "Instagram", icon: Camera, badgeClass: "bg-fuchsia-500/15 text-fuchsia-500", charLimit: 2200, hashtagGuidance: "5-15 hashtags, mix of broad and niche", benchmarkEngagementRate: 0.03 },
  facebook: { id: "facebook", label: "Facebook", icon: ThumbsUp, badgeClass: "bg-blue-500/15 text-blue-500", charLimit: 2000, hashtagGuidance: "1-3 hashtags, keep it conversational", benchmarkEngagementRate: 0.01 },
  linkedin: { id: "linkedin", label: "LinkedIn", icon: Briefcase, badgeClass: "bg-sky-600/15 text-sky-600", charLimit: 3000, hashtagGuidance: "3-5 professional hashtags", benchmarkEngagementRate: 0.039 },
  x: { id: "x", label: "X", icon: AtSign, badgeClass: "bg-foreground/10 text-foreground", charLimit: 280, hashtagGuidance: "1-2 hashtags max, brevity wins", benchmarkEngagementRate: 0.017 },
  tiktok: { id: "tiktok", label: "TikTok", icon: Music2, badgeClass: "bg-teal-500/15 text-teal-500", charLimit: 2200, hashtagGuidance: "3-6 trending + niche hashtags", benchmarkEngagementRate: 0.016 },
}

export const PLATFORM_LIST = Object.values(PLATFORMS)

/**
 * Generates a realistic engagement breakdown for a given platform and
 * reach, anchored to that platform's benchmarkEngagementRate above.
 * `variance` (0-1) adds deterministic-or-random spread around the rate.
 */
export function simulateEngagement(platform: Platform, reach: number, varianceFn: () => number = Math.random) {
  const rate = PLATFORMS[platform].benchmarkEngagementRate * (0.8 + varianceFn() * 0.4)
  const total = Math.round(reach * rate)
  const likes = Math.round(total * 0.72)
  const comments = Math.round(total * 0.1)
  const shares = Math.round(total * 0.08)
  const saves = Math.max(0, total - likes - comments - shares)
  return { likes, comments, shares, reach, saves }
}
