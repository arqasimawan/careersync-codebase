
import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { UsersIcon, BookIcon, TrophyIcon, BarChart3Icon } from 'lucide-react';
import { useChallenges, useSubmissions } from '@/services/api';
import { filterByUser, computeTotals } from '@/lib/stats';

// Colors used for charts
const DOMAIN_COLORS: Record<string, string> = {
  SE: '#2563eb',
  CS: '#00897B',
  AI: '#9C27B0',
  DS: '#F57C00',
  Cyber: '#880E4F',
};

// Component for displaying analytics overview cards
const StatCard = ({ title, value, description, icon, trend }: { 
  title: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  trend?: { value: number; label: string };
}) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <div className="h-8 w-8 rounded-md bg-primary/10 p-1 text-primary">
            {icon}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
        {trend && (
          <div className={`flex items-center mt-1 text-xs ${trend.value >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const AnalyticsDashboard: React.FC = () => {
  const { data: challenges = [] } = useChallenges([]);
  const { data: submissions = [] } = useSubmissions([]);

  const totalStudents = useMemo(() => {
    const emails = new Set<string>();
    submissions.forEach((s) => { if (s.userEmail) emails.add(s.userEmail); });
    return emails.size;
  }, [submissions]);

  const completions = useMemo(() => submissions.filter((s) => s.status === 'success').length, [submissions]);

  const avgXP = useMemo(() => {
    const emails = Array.from(new Set(submissions.map((s) => s.userEmail).filter(Boolean)));
    if (emails.length === 0 || challenges.length === 0) return 0;
    const total = emails.reduce((sum, email) => {
      const mine = filterByUser(submissions, email);
      const { totalXP } = computeTotals(challenges, mine);
      return sum + totalXP;
    }, 0);
    return Math.round(total / emails.length);
  }, [submissions, challenges]);

  // Dynamic weekly user activity for past 8 weeks
  const weeklyUserData = useMemo(() => {
    const now = new Date();
    const startOfWeek = (d: Date) => {
      const nd = new Date(d);
      const day = nd.getDay();
      const diff = nd.getDate() - day; // Sunday as start
      nd.setDate(diff);
      nd.setHours(0, 0, 0, 0);
      return nd;
    };
    const weekStarts: Date[] = [];
    const s0 = startOfWeek(now);
    for (let i = 7; i >= 0; i--) {
      const w = new Date(s0);
      w.setDate(s0.getDate() - i * 7);
      weekStarts.push(w);
    }
    const firstByEmail: Record<string, Date> = {};
    submissions
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      .forEach((s) => {
        if (!firstByEmail[s.userEmail]) firstByEmail[s.userEmail] = new Date(s.createdAt);
      });
    return weekStarts.map((ws, idx) => {
      const we = new Date(ws);
      we.setDate(ws.getDate() + 7);
      const activeEmails = new Set<string>();
      submissions.forEach((s) => {
        const d = new Date(s.createdAt);
        if (d >= ws && d < we) activeEmails.add(s.userEmail);
      });
      let newUsers = 0;
      Object.entries(firstByEmail).forEach(([email, d]) => {
        if (d >= ws && d < we) newUsers++;
      });
      return {
        name: `Week ${idx + 1}`,
        active: activeEmails.size,
        new: newUsers,
      };
    });
  }, [submissions]);

  // Dynamic domain completion distribution (success only)
  const domainCompletionData = useMemo(() => {
    const byDomain: Record<string, number> = {};
    submissions.filter((s) => s.status === 'success').forEach((s) => {
      byDomain[s.domain] = (byDomain[s.domain] ?? 0) + 1;
    });
    const entries = Object.entries(byDomain);
    if (entries.length === 0) return [] as Array<{ name: string; value: number; color: string }>;
    return entries.map(([name, value]) => ({ name, value, color: DOMAIN_COLORS[name] ?? '#6b7280' }));
  }, [submissions]);

  // Dynamic difficulty distribution based on available challenges
  const difficultyData = useMemo(() => {
    const counts = { easy: 0, medium: 0, hard: 0 } as Record<string, number>;
    challenges.forEach((c) => { counts[c.difficulty] = (counts[c.difficulty] ?? 0) + 1; });
    return [
      { name: 'Easy', value: counts.easy, color: '#10b981' },
      { name: 'Medium', value: counts.medium, color: '#eab308' },
      { name: 'Hard', value: counts.hard, color: '#ef4444' },
    ];
  }, [challenges]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
        <StatCard
          title="Total Students"
          value={totalStudents}
          description="Active student accounts"
          icon={<UsersIcon className="h-5 w-5" />}
          trend={{ value: 12, label: "from last month" }}
        />
        <StatCard
          title="Challenges"
          value={challenges.length}
          description="Total challenges created"
          icon={<BookIcon className="h-5 w-5" />}
          trend={{ value: 8, label: "from last month" }}
        />
        <StatCard
          title="Completions"
          value={completions}
          description="Challenge completions"
          icon={<TrophyIcon className="h-5 w-5" />}
          trend={{ value: 24, label: "from last month" }}
        />
        <StatCard
          title="Avg. XP"
          value={avgXP}
          description="Per active student"
          icon={<BarChart3Icon className="h-5 w-5" />}
          trend={{ value: 6, label: "from last month" }}
        />
      </div>
      
      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">User Activity</TabsTrigger>
          <TabsTrigger value="challenges">Challenge Analytics</TabsTrigger>
          <TabsTrigger value="skills">Skill Progress</TabsTrigger>
        </TabsList>
        
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Growth & Activity</CardTitle>
              <CardDescription>Weekly active and new user counts over the past 8 weeks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={weeklyUserData}
                    margin={{
                      top: 5,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="active" stroke="#2563eb" name="Active Users" />
                    <Line type="monotone" dataKey="new" stroke="#10b981" name="New Users" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="challenges" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Challenge Completion by Domain</CardTitle>
                <CardDescription>Distribution of completed challenges across domains</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={domainCompletionData}
                        cx="50%"
                        cy="50%"
                        labelLine={true}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {domainCompletionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Challenge Difficulty Distribution</CardTitle>
                <CardDescription>Number of challenges by difficulty level</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={difficultyData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" name="Number of Challenges">
                        {difficultyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="skills" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Skill Progression</CardTitle>
              <CardDescription>Student progress through the most popular skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                    data={[]}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 60,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    {/* Placeholder until we have real skill progress data */}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsDashboard;
