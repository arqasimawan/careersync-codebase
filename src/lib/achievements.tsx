import React from 'react';
import type { AchievementProps } from '@/components/achievements/AchievementCard';
import type { Challenge, Submission } from '@/services/api';
import { Code, BookOpen, Coffee, Award, Database, Shield, Cpu, Server, HardDrive, BarChart2, Brain, Wifi } from 'lucide-react';
import { computeTotals, computeStreak } from '@/lib/stats';

type Ctx = {
  challenges: Challenge[];
  submissions: Submission[];
};

function baseDefs(): Omit<AchievementProps, 'unlocked' | 'dateUnlocked'>[] & { id: string }[] {
  return [
    {
      id: 'ach-1',
      title: 'Code Novice',
      description: 'Complete your first programming challenge',
      icon: <Code className="h-5 w-5 text-blue-500" />,
      rarity: 'common',
    },
    {
      id: 'ach-2',
      title: 'Persistent Learner',
      description: 'Log in for 7 consecutive days',
      icon: <BookOpen className="h-5 w-5 text-green-500" />,
      rarity: 'common',
    },
    {
      id: 'ach-3',
      title: 'Coffee Addict',
      description: 'Complete 5 challenges after 10 PM',
      icon: <Coffee className="h-5 w-5 text-brown-500" />,
      rarity: 'uncommon',
    },
    {
      id: 'ach-4',
      title: 'Perfect Score',
      description: 'Achieve a perfect score on any challenge',
      icon: <Award className="h-5 w-5 text-yellow-500" />,
      rarity: 'uncommon',
    },
    {
      id: 'ach-5',
      title: 'Data Wizard',
      description: 'Complete all Data Science challenges',
      icon: <Database className="h-5 w-5 text-orange-500" />,
      rarity: 'rare',
    },
    {
      id: 'ach-6',
      title: 'Cyber Guardian',
      description: 'Complete all Cybersecurity challenges',
      icon: <Shield className="h-5 w-5 text-red-500" />,
      rarity: 'rare',
    },
    {
      id: 'ach-7',
      title: 'AI Pioneer',
      description: 'Reach level 10 in AI skills',
      icon: <Brain className="h-5 w-5 text-purple-500" />,
      rarity: 'epic',
    },
    {
      id: 'ach-8',
      title: 'Full Stack Master',
      description: 'Complete all Software Engineering challenges',
      icon: <Server className="h-5 w-5 text-indigo-500" />,
      rarity: 'epic',
    },
    {
      id: 'ach-9',
      title: 'Algorithm Genius',
      description: 'Complete all Computer Science challenges',
      icon: <Cpu className="h-5 w-5 text-blue-600" />,
      rarity: 'legendary',
    },
    {
      id: 'ach-10',
      title: 'IT Virtuoso',
      description: 'Reach Level 20 in every skill domain',
      icon: <HardDrive className="h-5 w-5 text-teal-500" />,
      rarity: 'legendary',
    },
    {
      id: 'ach-11',
      title: 'Data Analyst',
      description: 'Complete 3 Data Science challenges',
      icon: <BarChart2 className="h-5 w-5 text-blue-400" />,
      rarity: 'uncommon',
    },
    {
      id: 'ach-12',
      title: 'Network Ninja',
      description: 'Complete 3 networking-related challenges',
      icon: <Wifi className="h-5 w-5 text-green-600" />,
      rarity: 'uncommon',
    },
  ];
}

export function getAchievements(ctx: Ctx): AchievementProps[] {
  const { challenges, submissions } = ctx;
  const totals = computeTotals(challenges, submissions);
  const streak = computeStreak(submissions);

  // Domain helpers
  const byId = new Map<string, Challenge>();
  challenges.forEach((c) => byId.set(c.id, c));
  const completedSet = new Set(totals.completedChallengeIds);

  const domainCompletedCounts = challenges.reduce<Record<string, number>>((acc, ch) => {
    const ok = completedSet.has(ch.id) ? 1 : 0;
    acc[ch.domain] = (acc[ch.domain] || 0) + ok;
    return acc;
  }, {});

  const domainTotals = challenges.reduce<Record<string, number>>((acc, ch) => {
    acc[ch.domain] = (acc[ch.domain] || 0) + 1;
    return acc;
  }, {});

  const nightSuccesses: Submission[] = submissions.filter((s) => {
    if (s.status !== 'success') return false;
    const hour = new Date(s.createdAt).getHours();
    return hour >= 22 || hour < 5; // late night work
  });

  const firstSuccess = (() => {
    const orderedAsc = [...submissions]
      .filter((s) => s.status === 'success')
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return orderedAsc[0] || null;
  })();

  const feedbackSuccess = submissions.find((s) => s.status === 'success' && !!s.resultMessage) || null;

  const defs = baseDefs();
  return defs.map((d) => {
    let unlocked = false;
    let dateUnlocked: string | undefined;

    switch (d.id) {
      case 'ach-1': {
        unlocked = totals.completedChallengeIds.length > 0;
        dateUnlocked = firstSuccess ? new Date(firstSuccess.createdAt).toLocaleDateString() : undefined;
        break;
      }
      case 'ach-2': {
        unlocked = streak.best >= 7;
        dateUnlocked = streak.lastActiveKey ?? undefined;
        break;
      }
      case 'ach-3': {
        unlocked = nightSuccesses.length >= 5;
        const fifth = nightSuccesses.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())[4];
        dateUnlocked = fifth ? new Date(fifth.createdAt).toLocaleDateString() : undefined;
        break;
      }
      case 'ach-4': {
        unlocked = !!feedbackSuccess; // graded success with feedback
        dateUnlocked = feedbackSuccess ? new Date(feedbackSuccess.createdAt).toLocaleDateString() : undefined;
        break;
      }
      case 'ach-5': {
        unlocked = (domainCompletedCounts['DS'] || 0) >= (domainTotals['DS'] || 0) && (domainTotals['DS'] || 0) > 0;
        break;
      }
      case 'ach-6': {
        unlocked = (domainCompletedCounts['Cyber'] || 0) >= (domainTotals['Cyber'] || 0) && (domainTotals['Cyber'] || 0) > 0;
        break;
      }
      case 'ach-7': {
        // Approximated: reaching overall level 10
        unlocked = totals.level >= 10;
        break;
      }
      case 'ach-8': {
        unlocked = (domainCompletedCounts['SE'] || 0) >= (domainTotals['SE'] || 0) && (domainTotals['SE'] || 0) > 0;
        break;
      }
      case 'ach-9': {
        unlocked = (domainCompletedCounts['CS'] || 0) >= (domainTotals['CS'] || 0) && (domainTotals['CS'] || 0) > 0;
        break;
      }
      case 'ach-10': {
        // Ambitious target; keep dynamic via overall level 20
        unlocked = totals.level >= 20;
        break;
      }
      case 'ach-11': {
        unlocked = (domainCompletedCounts['DS'] || 0) >= 3;
        const dsDates = submissions
          .filter((s) => s.status === 'success' && byId.get(s.challengeId)?.domain === 'DS')
          .map((s) => new Date(s.createdAt).getTime())
          .sort((a, b) => a - b);
        dateUnlocked = dsDates.length >= 3 ? new Date(dsDates[2]).toLocaleDateString() : undefined;
        break;
      }
      case 'ach-12': {
        unlocked = (domainCompletedCounts['Cyber'] || 0) >= 3;
        const cDates = submissions
          .filter((s) => s.status === 'success' && byId.get(s.challengeId)?.domain === 'Cyber')
          .map((s) => new Date(s.createdAt).getTime())
          .sort((a, b) => a - b);
        dateUnlocked = cDates.length >= 3 ? new Date(cDates[2]).toLocaleDateString() : undefined;
        break;
      }
      default:
        break;
    }

    return {
      id: d.id,
      title: d.title,
      description: d.description,
      icon: d.icon,
      unlocked,
      dateUnlocked,
      rarity: d.rarity,
    } as AchievementProps;
  });
}