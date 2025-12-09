
import React, { useMemo } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import AchievementCard from '@/components/achievements/AchievementCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Award, Trophy, Medal, Crown, Star, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '@/contexts/AuthContext';
import { useChallenges, useSubmissions } from '@/services/api';
import { mockChallenges } from '@/data/challengesData';
import { filterByUser } from '@/lib/stats';
import { getAchievements } from '@/lib/achievements';
import { cn } from '@/lib/utils';

const AchievementsPage: React.FC = () => {
  const { user } = useAuth();
  const { data: challenges = [] } = useChallenges(mockChallenges);
  const { data: submissions = [] } = useSubmissions([]);
  const mySubs = useMemo(() => filterByUser(submissions, user?.email), [submissions, user]);
  const dynamicAchievements = useMemo(() => getAchievements({ challenges, submissions: mySubs }), [challenges, mySubs]);

  // Filter achievements
  const unlockedAchievements = dynamicAchievements.filter(a => a.unlocked);
  const lockedAchievements = dynamicAchievements.filter(a => !a.unlocked);

  // Calculate progress
  const totalAchievements = dynamicAchievements.length;
  const completedAchievements = unlockedAchievements.length;
  const progressPercentage = (completedAchievements / totalAchievements) * 100;

  // Rarity stats
  const getRarityStats = (rarity: string) => {
    const total = dynamicAchievements.filter(a => a.rarity === rarity).length;
    const unlocked = dynamicAchievements.filter(a => a.rarity === rarity && a.unlocked).length;
    return { total, unlocked };
  }

  // Trigger confetti animation when achievement page loads
  React.useEffect(() => {
    if (unlockedAchievements.length > 0) {
      const timer = setTimeout(() => {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#a855f7', '#ec4899', '#3b82f6'] // purple, pink, blue
        });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [unlockedAchievements.length]);

  return (
    <DashboardLayout>
      <div className="p-2 space-y-6 max-w-[1600px] mx-auto">

        {/* Header Block with Premium Gradient */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 p-8 text-white shadow-xl isolate">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-1/2 left-1/4 w-full h-full bg-gradient-to-t from-black/10 to-transparent pointer-events-none -z-10"></div>

          <div className="flex flex-col md:flex-row justify-between items-end gap-6 relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md shadow-inner">
                  <Trophy className="w-8 h-8 text-yellow-300 drop-shadow-md" />
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight">Hall of Fame</h1>
              </div>
              <p className="text-purple-100 max-w-xl text-lg opacity-90 font-medium">
                Showcase your mastery. Unlock badges by completing challenges and pushing your limits.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 w-full md:w-auto min-w-[280px]">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-purple-100">Completion Rate</span>
                <span className="text-2xl font-bold">{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} className="h-3 bg-black/20" indicatorClassName="bg-gradient-to-r from-yellow-300 to-amber-500" />
              <p className="text-xs text-purple-200 mt-2 text-right">
                {completedAchievements} of {totalAchievements} Unlocked
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid - Bento Style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Common', icon: Award, color: 'text-slate-500', bg: 'bg-slate-50 dark:bg-slate-900/50', border: 'border-slate-200 dark:border-slate-800', stat: getRarityStats('common') },
            { label: 'Uncommon', icon: Medal, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/50', border: 'border-emerald-200 dark:border-emerald-800', stat: getRarityStats('uncommon') },
            { label: 'Rare', icon: Star, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/50', border: 'border-blue-200 dark:border-blue-800', stat: getRarityStats('rare') },
            { label: 'Epic+', icon: Crown, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/50', border: 'border-purple-200 dark:border-purple-800', stat: { total: getRarityStats('epic').total + getRarityStats('legendary').total, unlocked: getRarityStats('epic').unlocked + getRarityStats('legendary').unlocked } }
          ].map((item) => (
            <div key={item.label} className={cn("flex flex-col items-center justify-center p-4 rounded-2xl border transition-all hover:scale-[1.02] shadow-sm", item.bg, item.border)}>
              <div className={cn("p-2 rounded-full mb-2 bg-white dark:bg-black/20 shadow-sm", item.color)}>
                <item.icon className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">{item.stat.unlocked}<span className="text-muted-foreground/50 text-lg">/{item.stat.total}</span></span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Main Content Areas */}
        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex justify-center">
            <TabsList className="bg-muted/50 p-1 rounded-full h-12 inline-flex">
              <TabsTrigger value="all" className="rounded-full px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-md transition-all">All Badges</TabsTrigger>
              <TabsTrigger value="unlocked" className="rounded-full px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-md transition-all">Unlocked ({unlockedAchievements.length})</TabsTrigger>
              <TabsTrigger value="locked" className="rounded-full px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-md transition-all">Locked ({lockedAchievements.length})</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="unlocked" className="animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
            {unlockedAchievements.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {unlockedAchievements.map(achievement => (
                  <AchievementCard key={achievement.id} {...achievement} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-muted/20 rounded-3xl border border-dashed border-border">
                <div className="p-6 bg-muted/30 rounded-full mb-4">
                  <Lock className="w-12 h-12 text-muted-foreground/40" />
                </div>
                <h3 className="text-xl font-bold text-muted-foreground">No Badges Unlocked Yet</h3>
                <p className="text-sm text-muted-foreground/70 max-w-sm mt-2">Start completing challenges in the Skill Tree to earn your first badge!</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="locked" className="animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {lockedAchievements.map(achievement => (
                <AchievementCard key={achievement.id} {...achievement} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="all" className="animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {/* Show unlocked first, then locked */}
              {[...unlockedAchievements, ...lockedAchievements].map(achievement => (
                <AchievementCard key={achievement.id} {...achievement} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

      </div>
    </DashboardLayout>
  );
};

export default AchievementsPage;
