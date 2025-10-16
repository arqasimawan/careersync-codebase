import type { Challenge, Submission } from "@/services/api";

export const LEVEL_XP = 500;

export function toLocalDateKey(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function filterByUser(submissions: Submission[], userEmail?: string): Submission[] {
  if (!userEmail) return submissions;
  return submissions.filter((s) => s.userEmail === userEmail);
}

export function firstSuccessIdByChallenge(submissions: Submission[]): Map<string, string> {
  const sortedAsc = [...submissions].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
  const map = new Map<string, string>();
  for (const s of sortedAsc) {
    if (s.status === "success" && !map.has(s.challengeId)) {
      map.set(s.challengeId, s.id);
    }
  }
  return map;
}

export function computeTotals(
  challenges: Challenge[],
  submissions: Submission[],
) {
  const byId = new Map<string, Challenge>();
  challenges.forEach((c) => byId.set(c.id, c));
  const firstMap = firstSuccessIdByChallenge(submissions);
  const uniqueChallengeIds = Array.from(firstMap.keys());
  const totalXP = uniqueChallengeIds.reduce(
    (sum, cid) => sum + (byId.get(cid)?.xpReward ?? 0),
    0
  );
  const currentXP = totalXP % LEVEL_XP;
  const level = Math.max(1, Math.floor(totalXP / LEVEL_XP) + 1);
  return {
    totalXP,
    currentXP,
    level,
    levelXP: LEVEL_XP,
    completedChallengeIds: uniqueChallengeIds,
    firstSuccessIdByChallenge: firstMap,
  };
}

export function computeRecentActivity(
  submissions: Submission[],
  challenges: Challenge[],
  firstMap?: Map<string, string>,
  limit = 5,
) {
  const byId = new Map<string, Challenge>();
  challenges.forEach((c) => byId.set(c.id, c));
  const fm = firstMap ?? firstSuccessIdByChallenge(submissions);
  return submissions.slice(0, limit).map((s) => {
    const ch = byId.get(s.challengeId);
    const isFirst = s.status === "success" && fm.get(s.challengeId) === s.id;
    const xp = isFirst ? (ch?.xpReward ?? 0) : 0;
    return {
      id: s.id,
      title: s.challengeTitle || ch?.title || "Challenge",
      date: new Date(s.createdAt).toLocaleDateString(),
      status: s.status === "success" ? "completed" : s.status === "pending" ? "in_progress" : "failed",
      xp,
      description: s.resultMessage || "Challenge submission update",
      completion: s.status === "pending" ? 50 : s.status === "success" ? 100 : 0,
    };
  });
}

export function computeStreak(
  submissions: Submission[],
  now: Date = new Date(),
) {
  const completed = submissions.filter((s) => s.status === "success");
  const successDateKeys = new Set(
    completed.map((s) => toLocalDateKey(new Date(s.createdAt)))
  );
  const lastActiveKey = (() => {
    if (successDateKeys.size === 0) return null;
    const dates = Array.from(successDateKeys).map((k) => new Date(k));
    dates.sort((a, b) => b.getTime() - a.getTime());
    return toLocalDateKey(dates[0]);
  })();

  // Current streak: consecutive days ending today
  let current = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  while (successDateKeys.has(toLocalDateKey(cursor))) {
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Best streak: longest consecutive run
  let best = 0;
  const sortedKeysAsc = Array.from(successDateKeys).sort();
  let run = 0;
  let prev: Date | null = null;
  for (const key of sortedKeysAsc) {
    const d = new Date(key);
    if (prev) {
      const diffDays = Math.round(
        (d.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
      );
      if (diffDays === 1) {
        run += 1;
      } else {
        run = 1;
      }
    } else {
      run = 1;
    }
    best = Math.max(best, run);
    prev = d;
  }

  return {
    current,
    best,
    lastActiveKey,
  };
}