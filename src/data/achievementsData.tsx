
import React from 'react';
import { AchievementProps } from '@/components/achievements/AchievementCard';
import { Code, BookOpen, Coffee, Award, Database, Shield, Cpu, Server, HardDrive, BarChart2, Brain, Wifi } from 'lucide-react';

export const mockAchievements: AchievementProps[] = [
  {
    id: "ach-1",
    title: "Code Novice",
    description: "Complete your first programming challenge",
    icon: <Code className="h-5 w-5 text-blue-500" />,
    unlocked: true,
    dateUnlocked: "2025-01-15",
    rarity: "common"
  },
  {
    id: "ach-2",
    title: "Persistent Learner",
    description: "Log in for 7 consecutive days",
    icon: <BookOpen className="h-5 w-5 text-green-500" />,
    unlocked: true,
    dateUnlocked: "2025-01-20",
    rarity: "common"
  },
  {
    id: "ach-3",
    title: "Coffee Addict",
    description: "Complete 5 challenges after 10 PM",
    icon: <Coffee className="h-5 w-5 text-brown-500" />,
    unlocked: false,
    rarity: "uncommon"
  },
  {
    id: "ach-4",
    title: "Perfect Score",
    description: "Achieve a perfect score on any challenge",
    icon: <Award className="h-5 w-5 text-yellow-500" />,
    unlocked: true,
    dateUnlocked: "2025-02-05",
    rarity: "uncommon"
  },
  {
    id: "ach-5",
    title: "Data Wizard",
    description: "Complete all Data Science challenges",
    icon: <Database className="h-5 w-5 text-orange-500" />,
    unlocked: false,
    rarity: "rare"
  },
  {
    id: "ach-6",
    title: "Cyber Guardian",
    description: "Complete all Cybersecurity challenges",
    icon: <Shield className="h-5 w-5 text-red-500" />,
    unlocked: false,
    rarity: "rare"
  },
  {
    id: "ach-7",
    title: "AI Pioneer",
    description: "Reach level 10 in AI skills",
    icon: <Brain className="h-5 w-5 text-purple-500" />,
    unlocked: false,
    rarity: "epic"
  },
  {
    id: "ach-8",
    title: "Full Stack Master",
    description: "Complete all Software Engineering challenges",
    icon: <Server className="h-5 w-5 text-indigo-500" />,
    unlocked: false,
    rarity: "epic"
  },
  {
    id: "ach-9",
    title: "Algorithm Genius",
    description: "Complete all Computer Science challenges",
    icon: <Cpu className="h-5 w-5 text-blue-600" />,
    unlocked: false,
    rarity: "legendary"
  },
  {
    id: "ach-10",
    title: "IT Virtuoso",
    description: "Reach Level 20 in every skill domain",
    icon: <HardDrive className="h-5 w-5 text-teal-500" />,
    unlocked: false,
    rarity: "legendary"
  },
  {
    id: "ach-11",
    title: "Data Analyst",
    description: "Complete 3 Data Science challenges",
    icon: <BarChart2 className="h-5 w-5 text-blue-400" />,
    unlocked: true,
    dateUnlocked: "2025-03-10",
    rarity: "uncommon"
  },
  {
    id: "ach-12",
    title: "Network Ninja",
    description: "Complete 3 networking-related challenges",
    icon: <Wifi className="h-5 w-5 text-green-600" />,
    unlocked: false,
    rarity: "uncommon"
  }
];
