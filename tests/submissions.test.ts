import { describe, it, expect, beforeEach } from "vitest";
import {
  loadSubmissions,
  saveSubmissions,
  addSubmission,
  updateSubmissionStatus,
  resetSubmissions,
  type Submission,
} from "@/services/api";

function mkSub(id: string, cid: string, email: string, status: Submission["status"], dt: string): Submission {
  return {
    id,
    challengeId: cid,
    challengeTitle: cid,
    domain: "",
    userId: email,
    userName: email,
    userEmail: email,
    code: "",
    createdAt: new Date(dt).toISOString(),
    status,
  };
}

describe("submission operations", () => {
  beforeEach(() => {
    resetSubmissions();
  });

  it("load/save roundtrip persists data", () => {
    const initial: Submission[] = [
      mkSub("s1", "c1", "a@x", "pending", "2025-01-01"),
    ];
    saveSubmissions(initial);
    const loaded = loadSubmissions([]);
    expect(loaded).toHaveLength(1);
    expect(loaded[0].id).toBe("s1");
  });

  it("addSubmission prepends new submission", () => {
    const current: Submission[] = [mkSub("s1", "c1", "a@x", "pending", "2025-01-01")];
    const next = addSubmission(mkSub("s2", "c2", "a@x", "success", "2025-01-02"), current);
    expect(next.map((s) => s.id)).toEqual(["s2", "s1"]);
  });

  it("updateSubmissionStatus updates only the targeted id and persists", () => {
    const current: Submission[] = [
      mkSub("s1", "c1", "a@x", "pending", "2025-01-01"),
      mkSub("s2", "c2", "a@x", "failed", "2025-01-02"),
    ];
    saveSubmissions(current);
    const next = updateSubmissionStatus("s1", "success", "OK", current);
    expect(next.find((s) => s.id === "s1")?.status).toBe("success");
    expect(next.find((s) => s.id === "s1")?.resultMessage).toBe("OK");
    expect(next.find((s) => s.id === "s2")?.status).toBe("failed");
    // verify saved
    const loaded = loadSubmissions([]);
    expect(loaded.find((s) => s.id === "s1")?.status).toBe("success");
  });
});