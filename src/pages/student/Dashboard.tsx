import React, { useMemo } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Trophy, Award, BookOpen, Lightbulb, ArrowRight,
  Flame, Zap, User, GraduationCap, Star, Target,
  TrendingUp, Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useChallenges, useSubmissions } from '@/services/api';
import { mockChallenges } from '@/data/challengesData';
import { mockCourses } from '@/data/coursesData';
import { mockInsights } from '@/data/insightsData';
import { filterByUser, computeTotals, computeRecentActivity, computeStreak } from '@/lib/stats';
import { cn } from '@/lib/utils';

// Helper component for Bento Grid Items
interface BentoItemProps {
  className?: string;
  children: React.ReactNode;
}

const BentoItem = ({ className, children }: BentoItemProps) => (
  <div className={cn(
    "group relative overflow-hidden rounded-3xl bg-white border border-border/50 shadow-sm transition-all hover:shadow-md dark:bg-zinc-900",
    "flex flex-col",
    className
  )}>
    {children}
  </div>
);

const StudentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Data loading & Processing
  const { data: challenges = [] } = useChallenges(mockChallenges);
  const { data: submissions = [] } = useSubmissions([]);

  const mySubs = useMemo(() => filterByUser(submissions, user?.email), [submissions, user]);
  const totals = useMemo(() => computeTotals(challenges, mySubs), [challenges, mySubs]);
  const recentActivity = useMemo(() => computeRecentActivity(mySubs, challenges, totals.firstSuccessIdByChallenge, 10), [mySubs, challenges, totals]);
  const streak = useMemo(() => computeStreak(mySubs), [mySubs]);

  // Derived Data
  const studentData = {
    name: user?.name ?? 'Student',
    firstName: user?.name?.split(' ')[0] ?? 'Student',
    level: totals.level,
    currentXP: totals.currentXP,
    levelXP: totals.levelXP,
    xpProgress: Math.min(100, (totals.currentXP / totals.levelXP) * 100),
    totalXP: totals.totalXP,
    completedChallenges: totals.completedChallengeIds.length,
    streak: streak.current,
  };

  const featuredCourses = mockCourses.slice(0, 2);
  const latestInsight = mockInsights[0];

  return (
    <DashboardLayout>
      <div className="p-2 space-y-4 max-w-[1600px] mx-auto">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Overview</h1>
            <p className="text-muted-foreground">Here is what's happening with your learning today.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground hidden sm:inline-block">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <Button variant="outline" size="sm" onClick={() => navigate('/student/profile')} className="rounded-full">
              <User className="w-4 h-4 mr-2" />
              Profile
            </Button>
          </div>
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-4 auto-rows-[minmax(180px,auto)]">

          {/* 1. Welcome & Main Call to Action (Large) */}
          <BentoItem className="md:col-span-2 lg:col-span-8 p-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-600 text-white border-none shadow-lg">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12 border-2 border-white/30">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${studentData.name}`} />
                    <AvatarFallback>{studentData.firstName[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-2xl font-bold">Welcome back, {studentData.firstName}!</h2>
                    <p className="text-indigo-100 opacity-90">You have 3 exercises to complete today.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-4">
                <Button variant="secondary" className="rounded-full border-none bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm" onClick={() => navigate('/student/skills')}>
                  <Zap className="w-4 h-4 mr-2 text-yellow-300" />
                  Continue Learning
                </Button>
                <Button variant="secondary" className="rounded-full border-none bg-white text-indigo-700 hover:bg-indigo-50" onClick={() => navigate('/student/skills?tab=challenges')}>
                  Explore Challenges
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Decoration */}
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
              <Trophy className="w-64 h-64 -mb-12 -mr-12" />
            </div>
          </BentoItem>

          {/* 2. Level & XP Status (Tall) */}
          <BentoItem className="md:col-span-2 lg:col-span-4 p-6 bg-white dark:bg-zinc-900 justify-center">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current Level</p>
                <h3 className="text-4xl font-black text-foreground mt-1">{studentData.level}</h3>
              </div>
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-500" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">{studentData.currentXP} XP</span>
                <span className="text-muted-foreground">Target: {studentData.levelXP} XP</span>
              </div>
              <Progress value={studentData.xpProgress} className="h-3" />
              <p className="text-xs text-center text-muted-foreground mt-2">
                {Math.ceil(studentData.levelXP - studentData.currentXP)} more XP to level up!
              </p>
            </div>
          </BentoItem>

          {/* 3. Streak (Small) */}
          <BentoItem className="md:col-span-2 lg:col-span-3 p-0 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/10 border-orange-200/50">
            <div className="p-6 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/40 rounded-xl">
                  <Flame className="w-6 h-6 text-orange-600 dark:text-orange-500 fill-orange-600" />
                </div>
                <Badge variant="outline" className="border-orange-200 text-orange-700 bg-orange-50/50">
                  Active
                </Badge>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{studentData.streak}</h3>
                <p className="text-sm font-medium text-orange-800/80 dark:text-orange-400">Day Streak</p>
              </div>
            </div>
          </BentoItem>

          {/* 4. Quick Stats (Small) */}
          <BentoItem className="md:col-span-2 lg:col-span-3 p-6">
            <div className="h-full flex flex-col justify-between">
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="flex flex-col justify-center items-center text-center p-2 rounded-xl bg-gray-50 dark:bg-zinc-800/50">
                  <Target className="w-5 h-5 text-blue-500 mb-1" />
                  <span className="text-xl font-bold">{studentData.completedChallenges}</span>
                  <span className="text-[10px] uppercase text-muted-foreground font-semibold">Solved</span>
                </div>
                <div className="flex flex-col justify-center items-center text-center p-2 rounded-xl bg-gray-50 dark:bg-zinc-800/50">
                  <Star className="w-5 h-5 text-purple-500 mb-1" />
                  <span className="text-xl font-bold">{studentData.totalXP}</span>
                  <span className="text-[10px] uppercase text-muted-foreground font-semibold">Total XP</span>
                </div>
              </div>
            </div>
          </BentoItem>

          {/* 5. Recommended Courses (Medium/Wide) */}
          <BentoItem className="md:col-span-2 lg:col-span-6 p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-bold text-lg">Recommended For You</h3>
                <p className="text-xs text-muted-foreground">Based on your recent activity</p>
              </div>
              <Button variant="ghost" size="sm" className="h-8" onClick={() => navigate('/student/courses')}>View All</Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {featuredCourses.map(course => (
                <div key={course.id} className="group/course flex flex-col p-3 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border cursor-pointer" onClick={() => navigate(`/student/courses/${course.id}`)}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="px-2 py-1 rounded-md text-[10px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                      {course.difficulty}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" /> 98% match
                    </div>
                  </div>
                  <h4 className="font-semibold text-sm line-clamp-2 mb-1 group-hover/course:text-primary transition-colors">{course.title}</h4>
                  <p className="text-xs text-muted-foreground">{course.duration}</p>
                </div>
              ))}
            </div>
          </BentoItem>

          {/* 6. Recent Activity (Tall/Vertical) */}
          <BentoItem className="md:col-span-2 lg:col-span-6 lg:row-span-2 p-0">
            <div className="p-6 border-b border-border/50 sticky top-0 bg-white/95 backdrop-blur z-10 dark:bg-zinc-900/95">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    Activity Log
                  </h3>
                </div>
              </div>
            </div>

            <ScrollArea className="flex-1 w-full h-[300px] lg:h-auto">
              <div className="p-4 space-y-2">
                {recentActivity.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
                    <Calendar className="w-10 h-10 mb-2 opacity-20" />
                    <p className="text-sm">No activity recorded yet.</p>
                    <Button variant="link" size="sm" onClick={() => navigate('/student/challenges')}>Start a challenge</Button>
                  </div>
                ) : (
                  recentActivity.map((activity, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors">
                      <div className={cn(
                        "mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                        activity.type === 'challenge' ? "bg-blue-50 border-blue-100 text-blue-600 dark:bg-blue-900/20 dark:border-blue-800" : "bg-purple-50 border-purple-100 text-purple-600"
                      )}>
                        {activity.type === 'challenge' ? <Target className="w-4 h-4" /> : <Award className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <p className="text-sm font-medium leading-none truncate pr-2">{activity.title}</p>
                          <span className="text-[10px] text-muted-foreground shrink-0">{activity.date}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{activity.description}</p>
                        {activity.status === 'in_progress' && (
                          <div className="mt-2 w-20 h-1 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500" style={{ width: `${activity.completion}%` }}></div>
                          </div>
                        )}
                        {activity.status === 'completed' && (
                          <div className="mt-1 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                            Completed (+{activity.xp} XP)
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </BentoItem>

          {/* 7. Industry Insights (Wide/Short) */}
          <BentoItem className="md:col-span-2 lg:col-span-6 p-6 bg-slate-900 text-white dark:bg-black">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-blue-500 hover:bg-blue-600 text-white border-none">Analysis</Badge>
                  <span className="text-xs text-slate-400">{latestInsight?.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 leading-tight">{latestInsight?.title}</h3>
                <p className="text-sm text-slate-300 line-clamp-2">{latestInsight?.description}</p>
              </div>
              <div className="bg-white/10 p-3 rounded-xl shrink-0 ml-4 hidden sm:block">
                <Lightbulb className="w-6 h-6 text-yellow-300" />
              </div>
            </div>
            <div className="mt-auto pt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full bg-slate-700 border-2 border-slate-900 flex items-center justify-center text-[8px]">
                      {i}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-slate-400">+12 reading</span>
              </div>
              <Button size="sm" variant="secondary" className="rounded-full text-xs" onClick={() => navigate(`/student/insights/${latestInsight?.id}`)}>
                Read More
              </Button>
            </div>
          </BentoItem>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
