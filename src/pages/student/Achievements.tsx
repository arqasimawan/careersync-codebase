
import React, { useMemo } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import AchievementCard from '@/components/achievements/AchievementCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Award, Sparkles, TrendingUp, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '@/contexts/AuthContext';
import { useChallenges, useSubmissions } from '@/services/api';
import { mockChallenges } from '@/data/challengesData';
import { filterByUser } from '@/lib/stats';
import { getAchievements } from '@/lib/achievements';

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
  
  // Trigger confetti animation when achievement page loads
  React.useEffect(() => {
    // Only trigger confetti if user has unlocked achievements
    if (unlockedAchievements.length > 0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [unlockedAchievements.length]);
  
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-2">Achievements</h1>
      <p className="text-muted-foreground mb-6">
        Track your accomplishments and unlock badges as you progress in your IT journey.
      </p>
      
      <Card className="mb-6 overflow-hidden border-purple-200 shadow-md bg-gradient-to-br from-purple-50 to-white">
        <CardHeader className="pb-2 border-b border-purple-100">
          <CardTitle className="flex items-center text-purple-800">
            <Trophy className="h-6 w-6 text-purple-500 mr-2" />
            Overall Progress
          </CardTitle>
          <CardDescription>
            You've unlocked {completedAchievements} out of {totalAchievements} achievements
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm font-medium">
              <span>Progress</span>
              <span className="text-purple-700">{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-3 bg-purple-100">
              <div 
                className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </Progress>
          </div>
          
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2"><Award className="h-5 w-5 text-gray-500" /></div>
              <div className="text-sm text-muted-foreground">Common</div>
              <div className="text-xl font-bold text-gray-700">{dynamicAchievements.filter(a => a.rarity === 'common' && a.unlocked).length}/{dynamicAchievements.filter(a => a.rarity === 'common').length}</div>
            </div>
            <div className="bg-green-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2"><Award className="h-5 w-5 text-green-500" /></div>
              <div className="text-sm text-muted-foreground">Uncommon</div>
              <div className="text-xl font-bold text-green-700">{dynamicAchievements.filter(a => a.rarity === 'uncommon' && a.unlocked).length}/{dynamicAchievements.filter(a => a.rarity === 'uncommon').length}</div>
            </div>
            <div className="bg-blue-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2"><Award className="h-5 w-5 text-blue-500" /></div>
              <div className="text-sm text-muted-foreground">Rare</div>
              <div className="text-xl font-bold text-blue-700">{dynamicAchievements.filter(a => a.rarity === 'rare' && a.unlocked).length}/{dynamicAchievements.filter(a => a.rarity === 'rare').length}</div>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2"><Award className="h-5 w-5 text-purple-500" /></div>
              <div className="text-sm text-muted-foreground">Epic+</div>
              <div className="text-xl font-bold text-purple-700">
                {dynamicAchievements.filter(a => (a.rarity === 'epic' || a.rarity === 'legendary') && a.unlocked).length}/
                {dynamicAchievements.filter(a => a.rarity === 'epic' || a.rarity === 'legendary').length}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="unlocked" className="space-y-6">
        <TabsList className="bg-purple-100">
          <TabsTrigger value="unlocked" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            Unlocked ({unlockedAchievements.length})
          </TabsTrigger>
          <TabsTrigger value="locked" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            Locked ({lockedAchievements.length})
          </TabsTrigger>
          <TabsTrigger value="all" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            All ({totalAchievements})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="unlocked" className="animate-fade-in">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unlockedAchievements.map(achievement => (
              <AchievementCard key={achievement.id} {...achievement} />
            ))}
            
            {unlockedAchievements.length === 0 && (
              <div className="col-span-3 text-center py-12 bg-gray-50 rounded-lg">
                <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-muted-foreground">You haven't unlocked any achievements yet. Complete challenges to earn them!</p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="locked">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lockedAchievements.map(achievement => (
              <AchievementCard key={achievement.id} {...achievement} />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="all">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dynamicAchievements.map(achievement => (
              <AchievementCard key={achievement.id} {...achievement} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default AchievementsPage;
