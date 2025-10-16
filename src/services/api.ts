import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase, SUPABASE_ENABLED } from "./supabaseClient";
import { loadSettings } from "./settings";

// Types that mirror ChallengeCard props, but defined locally to avoid circular imports
export type Difficulty = "easy" | "medium" | "hard";

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  skillId: string;
  skillName: string;
  domain: string; // e.g., SE, CS, AI, DS, Cyber
  xpReward: number;
  timeEstimate: string;
  completionPercentage?: number;
}

const CHALLENGES_KEY = "careersync_challenges";
const SUBMISSIONS_KEY = "careersync_submissions";

// Safe localStorage helpers that fall back to in-memory store in non-browser envs
const memoryStore: Record<string, string> = {};

function lsGet(key: string): string | null {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch (_) {}
  return key in memoryStore ? memoryStore[key] : null;
}

function lsSet(key: string, value: string): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, value);
      return;
    }
  } catch (_) {}
  memoryStore[key] = value;
}

function lsRemove(key: string): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(key);
      return;
    }
  } catch (_) {}
  delete memoryStore[key];
}

// Pure functions for challenges persistence
export function loadChallenges(fallback: Challenge[]): Challenge[] {
  const raw = lsGet(CHALLENGES_KEY);
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as Challenge[];
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (_) {
    return fallback;
  }
}

export function saveChallenges(data: Challenge[]): void {
  lsSet(CHALLENGES_KEY, JSON.stringify(data));
}

export function createChallenge(data: Challenge, current: Challenge[]): Challenge[] {
  const next = [...current, data];
  saveChallenges(next);
  return next;
}

export function updateChallenge(id: string, data: Challenge, current: Challenge[]): Challenge[] {
  const next = current.map((c) => (c.id === id ? data : c));
  saveChallenges(next);
  return next;
}

export function deleteChallenge(id: string, current: Challenge[]): Challenge[] {
  const next = current.filter((c) => c.id !== id);
  saveChallenges(next);
  return next;
}

// React Query hooks for components
export function useChallenges(fallback: Challenge[]) {
  return useQuery({
    queryKey: ["challenges"],
    queryFn: async () => {
      if (SUPABASE_ENABLED) {
        let { data, error } = await supabase
          .from("challenges")
          .select("id,title,description,difficulty,skill_id,skill_name,domain,xp_reward,time_estimate")
          .order("created_at", { ascending: false });
        if (error) throw error;
        // If DB empty, seed from localStorage fallback
        if (!data || data.length === 0) {
          const seed = loadChallenges(fallback);
          if (seed.length > 0) {
            const payload = seed.map((c) => ({
              title: c.title,
              description: c.description,
              difficulty: c.difficulty,
              skill_id: c.skillId,
              skill_name: c.skillName,
              domain: c.domain,
              xp_reward: c.xpReward,
              time_estimate: c.timeEstimate,
            }));
            const insertRes = await supabase.from("challenges").insert(payload);
            if (insertRes.error) throw insertRes.error;
            const refetch = await supabase
              .from("challenges")
              .select("id,title,description,difficulty,skill_id,skill_name,domain,xp_reward,time_estimate")
              .order("created_at", { ascending: false });
            if (refetch.error) throw refetch.error;
            data = refetch.data ?? [];
          }
        }
        return (data ?? []).map((row: any) => ({
          id: row.id,
          title: row.title,
          description: row.description ?? "",
          difficulty: row.difficulty,
          skillId: row.skill_id,
          skillName: row.skill_name,
          domain: row.domain,
          xpReward: row.xp_reward ?? 0,
          timeEstimate: row.time_estimate ?? "",
        })) as Challenge[];
      }
      return loadChallenges(fallback);
    },
  });
}

export function useChallengeMutations() {
  const qc = useQueryClient();

  const create = useMutation({
    mutationFn: async ({ data, current }: { data: Challenge; current: Challenge[] }) => {
      if (SUPABASE_ENABLED) {
        const payload = {
          title: data.title,
          description: data.description,
          difficulty: data.difficulty,
          skill_id: data.skillId,
          skill_name: data.skillName,
          domain: data.domain,
          xp_reward: data.xpReward,
          time_estimate: data.timeEstimate,
        };
        const { error } = await supabase.from("challenges").insert(payload);
        if (error) throw error;
        return null as unknown as Challenge[]; // not used when Supabase enabled
      }
      return createChallenge(data, current);
    },
    onSuccess: (next) => {
      if (SUPABASE_ENABLED) {
        qc.invalidateQueries({ queryKey: ["challenges"] });
      } else {
        qc.setQueryData(["challenges"], next);
      }
    },
  });

  const update = useMutation({
    mutationFn: async ({ id, data, current }: { id: string; data: Challenge; current: Challenge[] }) => {
      if (SUPABASE_ENABLED) {
        const payload = {
          title: data.title,
          description: data.description,
          difficulty: data.difficulty,
          skill_id: data.skillId,
          skill_name: data.skillName,
          domain: data.domain,
          xp_reward: data.xpReward,
          time_estimate: data.timeEstimate,
        };
        const { error } = await supabase.from("challenges").update(payload).eq("id", id);
        if (error) throw error;
        return null as unknown as Challenge[];
      }
      return updateChallenge(id, data, current);
    },
    onSuccess: (next) => {
      if (SUPABASE_ENABLED) {
        qc.invalidateQueries({ queryKey: ["challenges"] });
      } else {
        qc.setQueryData(["challenges"], next);
      }
    },
  });

  const remove = useMutation({
    mutationFn: async ({ id, current }: { id: string; current: Challenge[] }) => {
      if (SUPABASE_ENABLED) {
        const { error } = await supabase.from("challenges").delete().eq("id", id);
        if (error) throw error;
        return null as unknown as Challenge[];
      }
      return deleteChallenge(id, current);
    },
    onSuccess: (next) => {
      if (SUPABASE_ENABLED) {
        qc.invalidateQueries({ queryKey: ["challenges"] });
      } else {
        qc.setQueryData(["challenges"], next);
      }
    },
  });

  return { create, update, remove };
}

// Utility for resetting (useful for tests/demos)
export function resetChallenges(): void {
  lsRemove(CHALLENGES_KEY);
}

// ---------------------- Submissions ----------------------
export type SubmissionStatus = "pending" | "success" | "failed";

export interface Submission {
  id: string;
  challengeId: string;
  challengeTitle: string;
  domain: string;
  userId: string;
  userName: string;
  userEmail: string;
  code: string;
  createdAt: string; // ISO
  status: SubmissionStatus;
  resultMessage?: string;
}

export function loadSubmissions(fallback: Submission[] = []): Submission[] {
  const raw = lsGet(SUBMISSIONS_KEY);
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as Submission[];
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (_) {
    return fallback;
  }
}

export function saveSubmissions(data: Submission[]): void {
  lsSet(SUBMISSIONS_KEY, JSON.stringify(data));
}

export function addSubmission(sub: Submission, current: Submission[]): Submission[] {
  const next = [sub, ...current];
  saveSubmissions(next);
  return next;
}

export function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus,
  message: string | undefined,
  current: Submission[],
): Submission[] {
  const next = current.map((s) => (s.id === id ? { ...s, status, resultMessage: message } : s));
  saveSubmissions(next);
  return next;
}

export function useSubmissions(fallback: Submission[] = []) {
  return useQuery({
    queryKey: ["submissions"],
    queryFn: async () => {
      const settings = loadSettings();
      const hours = Math.max(0, settings.challengeReviewPeriod ?? 0);
      const threshold = new Date(Date.now() - hours * 60 * 60 * 1000);
      if (SUPABASE_ENABLED) {
        let { data, error } = await supabase
          .from("submissions")
          .select("id,challenge_id,user_email,user_name,code,status,result_message,created_at,challenge:challenge_id(id,title,domain)")
          .order("created_at", { ascending: false });
        if (error) throw error;
        // Auto-approve any pending submissions older than the review period
        if (hours > 0 && data && data.length > 0) {
          const eligibleIds = (data as any[])
            .filter((row) => row.status === "pending" && new Date(row.created_at) <= threshold)
            .map((row) => row.id);
          if (eligibleIds.length > 0) {
            const upd = await supabase
              .from("submissions")
              .update({ status: "success", result_message: "Auto-approved after review period" })
              .in("id", eligibleIds);
            if (upd.error) throw upd.error;
            const refetch = await supabase
              .from("submissions")
              .select("id,challenge_id,user_email,user_name,code,status,result_message,created_at,challenge:challenge_id(id,title,domain)")
              .order("created_at", { ascending: false });
            if (refetch.error) throw refetch.error;
            data = refetch.data ?? data;
          }
        }
        // If DB empty, seed from localStorage (map by challenge title)
        if (!data || data.length === 0) {
          const localSubs = loadSubmissions([]);
          if (localSubs.length > 0) {
            const chRes = await supabase
              .from("challenges")
              .select("id,title,domain")
              .order("created_at", { ascending: false });
            if (chRes.error) throw chRes.error;
            const byTitle: Record<string, string> = {};
            (chRes.data ?? []).forEach((c: any) => { byTitle[c.title] = c.id; });
            const payload = localSubs.map((s) => ({
              challenge_id: byTitle[s.challengeTitle] ?? null,
              user_email: s.userEmail,
              user_name: s.userName,
              code: s.code,
              status: s.status,
              result_message: s.resultMessage ?? null,
              created_at: s.createdAt,
            })).filter((p) => p.challenge_id !== null);
            if (payload.length > 0) {
              const ins = await supabase.from("submissions").insert(payload);
              if (ins.error) throw ins.error;
              const refetch = await supabase
                .from("submissions")
                .select("id,challenge_id,user_email,user_name,code,status,result_message,created_at,challenge:challenge_id(id,title,domain)")
                .order("created_at", { ascending: false });
              if (refetch.error) throw refetch.error;
              data = refetch.data ?? [];
            }
          }
        }
        return (data ?? []).map((row: any) => ({
          id: row.id,
          challengeId: row.challenge_id,
          challengeTitle: row.challenge?.title ?? "",
          domain: row.challenge?.domain ?? "",
          userId: "", // not tracked in demo mode
          userName: row.user_name ?? "",
          userEmail: row.user_email ?? "",
          code: row.code ?? "",
          createdAt: row.created_at,
          status: row.status,
          resultMessage: row.result_message ?? undefined,
        })) as Submission[];
      }
      // Local storage path with auto-approval
      const local = loadSubmissions(fallback);
      if (hours > 0 && local.length > 0) {
        const next = local.map((s) =>
          s.status === "pending" && new Date(s.createdAt) <= threshold
            ? { ...s, status: "success", resultMessage: "Auto-approved after review period" }
            : s,
        );
        // Persist only if changed
        const changed = next.some((n, i) => n.status !== local[i].status || n.resultMessage !== local[i].resultMessage);
        if (changed) saveSubmissions(next);
        return next;
      }
      return local;
    },
  });
}

export function useSubmissionMutations() {
  const qc = useQueryClient();

  const add = useMutation({
    mutationFn: async ({ sub, current }: { sub: Submission; current: Submission[] }) => {
      if (SUPABASE_ENABLED) {
        const payload = {
          challenge_id: sub.challengeId,
          user_email: sub.userEmail,
          user_name: sub.userName,
          code: sub.code,
          status: sub.status,
          result_message: sub.resultMessage ?? null,
          created_at: sub.createdAt,
        };
        const { data, error } = await supabase
          .from("submissions")
          .insert(payload)
          .select("id")
          .single();
        if (error) throw error;
        // Return created id in a lightweight object while preserving type expectations
        return ({ id: data?.id } as unknown) as Submission[];
      }
      return addSubmission(sub, current);
    },
    onSuccess: (next) => {
      if (SUPABASE_ENABLED) {
        qc.invalidateQueries({ queryKey: ["submissions"] });
      } else {
        qc.setQueryData(["submissions"], next);
      }
    },
  });

  const setStatus = useMutation({
    mutationFn: async ({ id, status, message, current }: { id: string; status: SubmissionStatus; message?: string; current: Submission[] }) => {
      if (SUPABASE_ENABLED) {
        const { error } = await supabase
          .from("submissions")
          .update({ status, result_message: message ?? null })
          .eq("id", id);
        if (error) throw error;
        return null as unknown as Submission[];
      }
      return updateSubmissionStatus(id, status, message, current);
    },
    onSuccess: (next) => {
      if (SUPABASE_ENABLED) {
        qc.invalidateQueries({ queryKey: ["submissions"] });
      } else {
        qc.setQueryData(["submissions"], next);
      }
    },
  });

  return { add, setStatus };
}

export function resetSubmissions(): void {
  lsRemove(SUBMISSIONS_KEY);
}