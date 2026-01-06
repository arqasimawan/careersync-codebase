
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import SkillTree from '@/components/skills/SkillTree';
import ChallengesList from '@/components/challenges/ChallengesList';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Network, Target, Sparkles } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

const SkillsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'tree';

  const setTab = (value: string) => {
    setSearchParams({ tab: value });
  };

  return (
    <DashboardLayout>
      <div className="p-2 space-y-6 max-w-[1600px] mx-auto">

        {/* Header with visual flare */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-8 text-white shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Network className="w-8 h-8 text-violet-200" />
              Skill Matrix
            </h1>
            <p className="text-indigo-100 max-w-2xl text-lg opacity-90">
              Visualize your mastery across different IT domains. Unlock new nodes by completing challenges and proving your expertise.
            </p>
          </div>
        </div>

        <Tabs value={currentTab} onValueChange={setTab} className="space-y-6">
          <div className="flex justify-center md:justify-start">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-12 bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="tree" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-zinc-800 text-sm font-medium transition-all">
                <Network className="w-4 h-4 mr-2" />
                Skill Graph
              </TabsTrigger>
              <TabsTrigger value="challenges" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-zinc-800 text-sm font-medium transition-all">
                <Target className="w-4 h-4 mr-2" />
                Challenge Library
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="tree" className="animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
            <Card className="border-none shadow-none bg-transparent">
              <SkillTree />
            </Card>
          </TabsContent>

          <TabsContent value="challenges" className="animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
            <div className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-3xl p-6 border border-border/50 shadow-sm">
              <div className="mb-6 flex items-center gap-2 text-muted-foreground bg-muted/30 p-3 rounded-lg border border-border/50 w-fit">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <p className="text-sm">Complete challenges to earn XP and unlock nodes in your Skill Graph.</p>
              </div>
              <ChallengesList />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default SkillsPage;
