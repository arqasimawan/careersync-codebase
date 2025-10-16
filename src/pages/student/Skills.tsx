
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import SkillTree from '@/components/skills/SkillTree';
import ChallengesList from '@/components/challenges/ChallengesList';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const SkillsPage: React.FC = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-2">Your Skill Tree</h1>
      <p className="text-muted-foreground mb-6">
        Visualize your progress through different IT domains and identify new areas to develop.
      </p>
      
      <Tabs defaultValue="tree" className="space-y-6">
        <TabsList>
          <TabsTrigger value="tree">Skill Tree</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
        </TabsList>
        
        <TabsContent value="tree">
          <SkillTree />
        </TabsContent>
        
        <TabsContent value="challenges">
          <ChallengesList />
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default SkillsPage;
