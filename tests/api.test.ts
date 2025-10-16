import { describe, it, expect, beforeEach } from "vitest";
import {
  loadChallenges,
  saveChallenges,
  createChallenge,
  updateChallenge,
  deleteChallenge,
  resetChallenges,
  type Challenge,
} from "@/services/api";

const fallback: Challenge[] = [
  {
    id: "c-1",
    title: "FizzBuzz",
    description: "Write a function printing Fizz/Buzz",
    difficulty: "easy",
    skillId: "skill-1",
    skillName: "Programming Fundamentals",
    domain: "CS",
    xpReward: 50,
    timeEstimate: "15m",
  },
];

describe("challenge persistence", () => {
  beforeEach(() => {
    resetChallenges();
  });

  it("loads fallback when storage empty", () => {
    const data = loadChallenges(fallback);
    expect(data).toHaveLength(1);
    expect(data[0].id).toBe("c-1");
  });

  it("saves and loads challenges", () => {
    const sample: Challenge[] = [
      { ...fallback[0], id: "c-2", title: "Two Sum" },
    ];
    saveChallenges(sample);
    const data = loadChallenges([]);
    expect(data).toHaveLength(1);
    expect(data[0].id).toBe("c-2");
  });

  it("creates, updates, and deletes a challenge", () => {
    let current = loadChallenges(fallback);
    const newC: Challenge = {
      id: "c-3",
      title: "Palindrome",
      description: "Check palindromes",
      difficulty: "medium",
      skillId: "skill-2",
      skillName: "Data Structures",
      domain: "SE",
      xpReward: 100,
      timeEstimate: "30m",
    };

    current = createChallenge(newC, current);
    expect(current.find((c) => c.id === "c-3")).toBeTruthy();

    const updated = { ...newC, title: "Palindrome Check" };
    current = updateChallenge("c-3", updated, current);
    expect(current.find((c) => c.id === "c-3")?.title).toBe("Palindrome Check");

    current = deleteChallenge("c-3", current);
    expect(current.find((c) => c.id === "c-3")).toBeFalsy();
  });
});