import { describe, it, expect } from "vitest";
import { computeTotals, computeRecentActivity, computeStreak, filterByUser, LEVEL_XP } from "@/lib/stats";
import type { Challenge, Submission } from "@/services/api";

const baseChallenges: Challenge[] = [
  { id: "cA", title: "A", description: "", difficulty: "easy", skillId: "sA", skillName: "S A", domain: "SE", xpReward: 250, timeEstimate: "10m" },
  { id: "cB", title: "B", description: "", difficulty: "medium", skillId: "sB", skillName: "S B", domain: "CS", xpReward: 250, timeEstimate: "20m" },
  { id: "cC", title: "C", description: "", difficulty: "hard", skillId: "sC", skillName: "S C", domain: "AI", xpReward: 100, timeEstimate: "30m" },
];

function mkSub(id: string, challengeId: string, email: string, status: Submission["status"], dt: string): Submission {
  return {
    id,
    challengeId,
    challengeTitle: challengeId,
    domain: "",
    userId: email,
    userName: email,
    userEmail: email,
    code: "",
    createdAt: new Date(dt).toISOString(),
    status,
  };
}

describe("stats extensive cases", () => {
  it("handles duplicate completions for same challenge (XP once)", () => {
    const subs: Submission[] = [
      mkSub("s1", "cA", "a@x", "success", "2025-01-01"),
      mkSub("s2", "cA", "a@x", "success", "2025-01-02"), // reattempt
      mkSub("s3", "cB", "a@x", "failed", "2025-01-03"),
    ];
    const totals = computeTotals(baseChallenges, filterByUser(subs, "a@x"));
    expect(totals.completedChallengeIds).toEqual(["cA"]);
    expect(totals.totalXP).toBe(250);
    expect(totals.level).toBe(1);
    const recent = computeRecentActivity(subs, baseChallenges, totals.firstSuccessIdByChallenge, 3);
    const xpById = Object.fromEntries(recent.map((r: any) => [r.id, r.xp]));
    expect(xpById["s1"]).toBe(250);
    expect(xpById["s2"]).toBe(0);
    expect(xpById["s3"]).toBe(0);
  });

  it("level bumps on exact boundary and across multiple levels", () => {
    const challenges: Challenge[] = [
      { ...baseChallenges[0], id: "c1", xpReward: LEVEL_XP },
      { ...baseChallenges[1], id: "c2", xpReward: LEVEL_XP },
      { ...baseChallenges[2], id: "c3", xpReward: LEVEL_XP },
    ];
    const subs: Submission[] = [
      mkSub("s1", "c1", "a@x", "success", "2025-01-01"),
      mkSub("s2", "c2", "a@x", "success", "2025-01-02"),
      mkSub("s3", "c3", "a@x", "success", "2025-01-03"),
    ];
    const totals = computeTotals(challenges, filterByUser(subs, "a@x"));
    expect(totals.totalXP).toBe(LEVEL_XP * 3);
    expect(totals.level).toBe(Math.floor((LEVEL_XP * 3) / LEVEL_XP) + 1); // 4
    expect(totals.currentXP).toBe(0);
  });

  it("recent activity respects limit and status mapping", () => {
    const subs: Submission[] = [
      mkSub("s5", "cC", "a@x", "pending", "2025-01-05"),
      mkSub("s4", "cB", "a@x", "failed", "2025-01-04"),
      mkSub("s3", "cB", "a@x", "success", "2025-01-03"),
      mkSub("s2", "cA", "a@x", "pending", "2025-01-02"),
      mkSub("s1", "cA", "a@x", "success", "2025-01-01"),
    ];
    const totals = computeTotals(baseChallenges, filterByUser(subs, "a@x"));
    const recent2 = computeRecentActivity(subs, baseChallenges, totals.firstSuccessIdByChallenge, 2);
    expect(recent2).toHaveLength(2);
    expect(recent2[0].status).toBe("in_progress");
    expect(recent2[1].status).toBe("failed");
  });

  it("streak counts one per calendar day even with multiple successes", () => {
    const subs: Submission[] = [
      mkSub("s1", "cA", "a@x", "success", "2025-01-10T08:00:00Z"),
      mkSub("s2", "cB", "a@x", "success", "2025-01-10T16:00:00Z"), // same calendar day
      mkSub("s3", "cC", "a@x", "success", "2025-01-11T09:00:00Z"),
      mkSub("s4", "cA", "a@x", "success", "2025-01-13T09:00:00Z"), // gap breaks streak
    ];
    const streak = computeStreak(filterByUser(subs, "a@x"), new Date("2025-01-13T12:00:00Z"));
    expect(streak.current).toBe(1); // only 2025-01-13 today
    expect(streak.best).toBe(2); // 10-11 was the longest consecutive
    expect(streak.lastActiveKey).toBe("2025-01-13");
  });

  it("streak returns zeros and nulls when there are no successes", () => {
    const subs: Submission[] = [
      mkSub("s1", "cA", "a@x", "failed", "2025-01-10"),
      mkSub("s2", "cB", "a@x", "pending", "2025-01-11"),
    ];
    const streak = computeStreak(filterByUser(subs, "a@x"), new Date("2025-01-12"));
    expect(streak.current).toBe(0);
    expect(streak.best).toBe(0);
    expect(streak.lastActiveKey).toBeNull();
  });
});