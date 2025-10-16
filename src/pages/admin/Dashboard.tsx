
import React, { useMemo } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UsersIcon, BookIcon, TrophyIcon, Code, List } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useNavigate } from 'react-router-dom';
import AnalyticsDashboard from '@/components/admin/AnalyticsDashboard';
import SubmissionsTable from '@/components/admin/SubmissionsTable';
import { useChallenges, useSubmissions, type Challenge } from '@/services/api';
import { mockChallenges as seedChallenges } from '@/data/challengesData';
const FALLBACK_CHALLENGES: Challenge[] = (seedChallenges as any).map((c: any) => ({
  id: c.id,
  title: c.title,
  description: c.description,
  difficulty: c.difficulty,
  skillId: c.skillId,
  skillName: c.skillName,
  domain: c.domain,
  xpReward: c.xpReward,
  timeEstimate: c.timeEstimate,
  completionPercentage: c.completionPercentage,
}));

type ActivityItem = {
  id: string;
  name?: string;
  email?: string;
  action: string;
  item?: string;
  date: string;
};

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { data: challenges = FALLBACK_CHALLENGES } = useChallenges(FALLBACK_CHALLENGES);
  const { data: submissions = [] } = useSubmissions([]);

  const challengeTitleById = useMemo(() => {
    const map = new Map<string, string>();
    challenges.forEach((c) => map.set(c.id, c.title));
    return map;
  }, [challenges]);

  const totalStudents = useMemo(() => {
    const emails = new Set<string>();
    submissions.forEach((s) => {
      if (s.userEmail) emails.add(s.userEmail);
    });
    return emails.size;
  }, [submissions]);

  const newUsersToday = useMemo(() => {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const emails = new Set<string>();
    submissions.forEach((s) => {
      if (!s.createdAt) return;
      const d = new Date(s.createdAt);
      if (d >= startOfDay && d < endOfDay && s.userEmail) emails.add(s.userEmail);
    });
    return emails.size;
  }, [submissions]);

  const activeChallenges = useMemo(() => challenges.length, [challenges]);

  const completionCounts = useMemo(() => {
    const total = submissions.filter((s) => s.status === 'success').length;
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const last7Days = submissions.filter((s) => {
      if (s.status !== 'success' || !s.createdAt) return false;
      const d = new Date(s.createdAt);
      return d >= sevenDaysAgo;
    }).length;
    return { total, last7Days };
  }, [submissions]);

  const recentStudentActivity: ActivityItem[] = useMemo(() => {
    const items = submissions
      .slice()
      .sort((a, b) => {
        const da = new Date(a.updatedAt || a.createdAt || 0).getTime();
        const db = new Date(b.updatedAt || b.createdAt || 0).getTime();
        return db - da;
      })
      .slice(0, 10)
      .map((s) => {
        let action = 'Started challenge';
        if (s.status === 'success') action = 'Completed challenge';
        else if (s.status === 'failed') action = 'Failed attempt';
        const itemTitle = challengeTitleById.get(s.challengeId);
        const date = new Date(s.updatedAt || s.createdAt || Date.now()).toISOString().slice(0, 10);
        return {
          id: s.id,
          name: s.userName,
          email: s.userEmail,
          action,
          item: itemTitle,
          date,
        } as ActivityItem;
      });
    return items;
  }, [submissions, challengeTitleById]);
  
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Manage students, challenges, and track platform analytics.
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="py-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <UsersIcon className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="py-0">
            <div className="text-3xl font-bold">{totalStudents}</div>
          </CardContent>
          <CardFooter className="py-4">
            <p className="text-xs text-muted-foreground">
              {newUsersToday} new today
            </p>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader className="py-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Active Challenges</CardTitle>
              <BookIcon className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="py-0">
            <div className="text-3xl font-bold">{activeChallenges}</div>
          </CardContent>
          <CardFooter className="py-4">
            <Button size="sm" variant="ghost" onClick={() => navigate('/admin/challenges')}>
              <List className="h-4 w-4 mr-2" />
              View all
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader className="py-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Completions</CardTitle>
              <TrophyIcon className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="py-0">
            <div className="text-3xl font-bold">{completionCounts.total}</div>
          </CardContent>
          <CardFooter className="py-4">
            <p className="text-xs text-muted-foreground">
              {completionCounts.last7Days} in the last 7 days
            </p>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader className="py-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Add Challenge</CardTitle>
              <Code className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="py-0">
            <div className="text-sm">Create a new challenge for students</div>
          </CardContent>
          <CardFooter className="py-4">
            <Button size="sm" onClick={() => navigate('/admin/challenges')}>
              Create new
            </Button>
          </CardFooter>
        </Card>
      </div>
      
      <Tabs defaultValue="activity" className="space-y-6">
        <TabsList>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Recent Student Activity</CardTitle>
              <CardDescription>The latest activity across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentStudentActivity.map((activity) => (
                    <TableRow key={activity.id}>
                      <TableCell className="font-medium">{activity.name || '—'}</TableCell>
                      <TableCell>{activity.email || '—'}</TableCell>
                      <TableCell>{activity.action}</TableCell>
                      <TableCell>{activity.item || ''}</TableCell>
                      <TableCell>{activity.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Activity
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="submissions">
          <SubmissionsTable />
        </TabsContent>

        <TabsContent value="analytics">
          <AnalyticsDashboard />
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default AdminDashboard;
