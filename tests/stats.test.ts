import { describe, it, expect } from "vitest";
import { computeTotals, filterByUser, computeRecentActivity, computeStreak, LEVEL_XP } from "@/lib/stats";
import type { Challenge, Submission } from "@/services/api";

const challenges: Challenge[] = [
  {
    id: "c1",
    title: "Challenge 1",
    description: "",
    difficulty: "easy",
    skillId: "s1",
    skillName: "Skill 1",
    domain: "CS",
    xpReward: 100,
    timeEstimate: "10m",
  },
  {
    id: "c2",
    title: "Challenge 2",
    description: "",
    difficulty: "medium",
    skillId: "s2",
    skillName: "Skill 2",
    domain: "SE",
    xpReward: 200,
    timeEstimate: "20m",
  },
];

const allSubs: Submission[] = [
  // User A timeline (descending order like DB):
  { id: "s4", challengeId: "c2", challengeTitle: "Challenge 2", domain: "SE", userId: "uA", userName: "A", userEmail: "a@example.com", code: "", createdAt: new Date("2025-04-04").toISOString(), status: "success" },
  { id: "s3", challengeId: "c1", challengeTitle: "Challenge 1", domain: "CS", userId: "uA", userName: "A", userEmail: "a@example.com", code: "", createdAt: new Date("2025-04-03").toISOString(), status: "success" },
  { id: "s2", challengeId: "c1", challengeTitle: "Challenge 1", domain: "CS", userId: "uA", userName: "A", userEmail: "a@example.com", code: "", createdAt: new Date("2025-04-02").toISOString(), status: "success" },
  { id: "s1", challengeId: "c1", challengeTitle: "Challenge 1", domain: "CS", userId: "uA", userName: "A", userEmail: "a@example.com", code: "", createdAt: new Date("2025-04-01").toISOString(), status: "failed" },
  // Other user
  { id: "s5", challengeId: "c1", challengeTitle: "Challenge 1", domain: "CS", userId: "uB", userName: "B", userEmail: "b@example.com", code: "", createdAt: new Date("2025-04-05").toISOString(), status: "success" },
];

describe("stats rules", () => {
  it("dedupes XP to first successful attempt per challenge", () => {
    const mySubs = filterByUser(allSubs, "a@example.com");
    const totals = computeTotals(challenges, mySubs);
    expect(totals.completedChallengeIds.sort()).toEqual(["c1", "c2"].sort());
    expect(totals.totalXP).toBe(100 + 200);
    expect(totals.currentXP).toBe((100 + 200) % LEVEL_XP);
    expect(totals.level).toBe(1);
  });

  it("recent activity awards XP only for first success", () => {
    const mySubs = filterByUser(allSubs, "a@example.com");
    const totals = computeTotals(challenges, mySubs);
    const recent = computeRecentActivity(mySubs, challenges, totals.firstSuccessIdByChallenge, 4);
    const byId: Record<string, number> = Object.fromEntries(recent.map((r: any) => [r.id, r.xp]));
    // First success for c2 (s4) grants 200 XP
    expect(byId["s4"]).toBe(200);
    // Second success for c1 (s3) grants 0 XP
    expect(byId["s3"]).toBe(0);
    // First success for c1 (s2) grants 100 XP
    expect(byId["s2"]).toBe(100);
    // Fail has 0 XP
    expect(byId["s1"]).toBe(0);
  });

  it("computes streaks based on calendar dates", () => {
    const mySubs = filterByUser(allSubs, "a@example.com");
    // With now at 2025-04-04, we have successes on 2,3,4 -> current = 3, best = 3
    const streak = computeStreak(mySubs, new Date("2025-04-04"));
    expect(streak.current).toBe(3);
    expect(streak.best).toBe(3);
    expect(streak.lastActiveKey).toBe("2025-04-04");
    // Move now to 2025-04-06 -> current resets to 0, best still 3
    const streakLater = computeStreak(mySubs, new Date("2025-04-06"));
    expect(streakLater.current).toBe(0);
    expect(streakLater.best).toBe(3);
  });
});