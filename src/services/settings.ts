import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type PlatformSettings = {
  siteName: string;
  siteDescription: string;
  enableRegistration: boolean;
  requireEmailVerification: boolean;
  enableChallengeSubmissions: boolean;
  enablePublicProfiles: boolean;
  maximumXPPerDay: number;
  challengeReviewPeriod: number; // hours
  apiEndpoint: string;
  apiKey: string;
};

export const DEFAULT_SETTINGS: PlatformSettings = {
  siteName: "CareerSync",
  siteDescription: "A gamified IT upskilling platform for university students",
  enableRegistration: true,
  requireEmailVerification: false,
  enableChallengeSubmissions: true,
  enablePublicProfiles: false,
  maximumXPPerDay: 500,
  challengeReviewPeriod: 24,
  apiEndpoint: "https://api.careersync.example.com",
  apiKey: "••••••••••••••••",
};

const SETTINGS_KEY = "careersync_settings";

// Safe localStorage helpers that fall back to in-memory store in non-browser envs
const memoryStore: Record<string, string> = {};

function lsGet(key: string): string | null {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch (_) { }
  return key in memoryStore ? memoryStore[key] : null;
}

function lsSet(key: string, value: string): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, value);
      return;
    }
  } catch (_) { }
  memoryStore[key] = value;
}

export function loadSettings(): PlatformSettings {
  const raw = lsGet(SETTINGS_KEY);
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const parsed = JSON.parse(raw) as PlatformSettings;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch (_) {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(next: PlatformSettings): void {
  lsSet(SETTINGS_KEY, JSON.stringify(next));
}

export function useSettings() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: async () => loadSettings(),
  });
}

export function useSettingsMutations() {
  const qc = useQueryClient();
  const update = useMutation({
    mutationFn: async (next: PlatformSettings) => {
      saveSettings(next);
      return next;
    },
    onSuccess: (next) => {
      qc.setQueryData(["settings"], next);
    },
  });
  return { update };
}