import React, { useMemo } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import XPProgress from '@/components/progress/XPProgress';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CourseCard from '@/components/courses/CourseCard';
import InsightCard from '@/components/insights/InsightCard';
import { mockCourses } from '@/data/coursesData';
import { mockInsights } from '@/data/insightsData';
import { mockChallenges } from '@/data/challengesData';
import { useChallenges, useSubmissions } from '@/services/api';
import { filterByUser, computeTotals, computeRecentActivity, computeStreak } from '@/lib/stats';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Trophy, Award, BookOpen, Lightbulb, ArrowRight, CheckCircle, 
  Flame, Calendar, Lock, Clock, Zap, User, FileText, GraduationCap
} from 'lucide-react';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';

const featuredCourses = mockCourses.slice(0, 3).map(course => ({
  ...course,
  completionPercentage: Math.floor(Math.random() * 100)
}));

const featuredInsights = mockInsights.slice(0, 2);

const StudentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  // Load real challenges and submissions (Supabase or local fallback)
  const { data: challenges = [] } = useChallenges(mockChallenges);
  const { data: submissions = [] } = useSubmissions([]);

  // Build a quick lookup for challenge attributes
  const challengeById = useMemo(() => {
    const m = new Map<string, { title: string; xpReward: number; domain: string }>();
    challenges.forEach((c) => m.set(c.id, { title: c.title, xpReward: c.xpReward, domain: c.domain }));
    return m;
  }, [challenges]);

  // Current user's submissions
  const mySubs = useMemo(() => filterByUser(submissions, user?.email), [submissions, user]);

  // Totals and level (first success only per challenge)
  const totals = useMemo(() => computeTotals(challenges, mySubs), [challenges, mySubs]);
  const totalXP = totals.totalXP;
  const currentXP = totals.currentXP;
  const level = totals.level;
  const levelXP = totals.levelXP;

  // Recent activity derived from current user's submissions
  const recentActivity = useMemo(() => computeRecentActivity(mySubs, challenges, totals.firstSuccessIdByChallenge, 5), [mySubs, challenges, totals]);

  // Streak calculation: at least one successful submission per calendar date
  const streak = useMemo(() => computeStreak(mySubs), [mySubs]);
  
  const studentData = {
    name: user?.name ?? 'Student User',
    email: user?.email ?? 'student@example.com',
    profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=b6e3f4",
    joinDate: "",
    level,
    currentXP,
    levelXP,
    totalXP,
    completedChallenges: totals.completedChallengeIds.length,
    achievementsCount: 5,
    streak: {
      current: streak.current,
      best: streak.best,
      lastActive: streak.lastActiveKey ? new Date(streak.lastActiveKey).toLocaleDateString() : '—',
    },
    skills: {
      unlocked: 8,
      completed: 3,
      locked: 12,
    },
  };
  
  const handleCourseStart = (id: string) => {
    navigate(`/student/courses/${id}`);
  };
  
  return (
    <DashboardLayout>
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {studentData.name}!</h1>
            <p className="text-muted-foreground">
              Continue your IT skills development journey. You're on track to becoming an IT professional!
            </p>
          </div>
          <div className="hidden md:block">
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={() => navigate('/student/profile')}
            >
              <User className="h-4 w-4" />
              <span>My Profile</span>
            </Button>
          </div>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-6 md:col-span-2">
          <XPProgress 
            currentXP={studentData.currentXP}
            levelXP={studentData.levelXP}
            level={studentData.level}
          />
          
          <Card className="overflow-hidden border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 text-yellow-500 mr-2" />
                Recent Activity
              </CardTitle>
              <CardDescription>Your latest progress and achievements</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {recentActivity.length === 0 ? (
                  <div className="p-4 text-sm text-muted-foreground">No recent activity yet. Start a challenge to see updates.</div>
                ) : recentActivity.map(activity => (
                  <TooltipProvider key={activity.id}>
                    <Tooltip>
                      <div className="relative">
                        <TooltipTrigger asChild>
                          <div className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                            <div className="flex items-center">
                              {activity.type === 'challenge' && (
                                <div className="bg-blue-100 p-2 rounded-full mr-3">
                                  <BookOpen className="h-5 w-5 text-blue-600" />
                                </div>
                              )}
                              
                              <div>
                                <p className="font-medium">{activity.title}</p>
                                <p className="text-sm text-muted-foreground">{activity.date}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center">
                              {activity.status === 'completed' && (
                                <Badge className="bg-green-500">Completed</Badge>
                              )}
                              {activity.status === 'in_progress' && (
                                <div className="flex flex-col items-end space-y-1">
                                  <Badge variant="outline" className="border-blue-500 text-blue-600">In Progress</Badge>
                                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div 
                                      className="h-full bg-blue-500 rounded-full" 
                                      style={{ width: `${activity.completion}%` }}
                                    ></div>
                                  </div>
                                </div>
                              )}
                              
                              {activity.xp > 0 && (
                                <span className="text-sm font-bold ml-3 bg-amber-100 text-amber-800 px-2 py-1 rounded">+{activity.xp} XP</span>
                              )}
                            </div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="max-w-xs bg-white p-3 z-50 shadow-xl">
                          <div className="space-y-2">
                            <p className="font-medium">{activity.title}</p>
                            <p className="text-sm">{activity.description}</p>
                            {activity.status === 'completed' && (
                              <div className="text-xs bg-green-50 p-2 rounded border border-green-100">
                                <span className="font-medium text-green-700">Completed on: </span>
                                <span className="text-green-600">{activity.date}</span>
                              </div>
                            )}
                          </div>
                        </TooltipContent>
                      </div>
                    </Tooltip>
                  </TooltipProvider>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card className="overflow-hidden border-t-4 border-t-blue-500">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center text-xl">
                  <GraduationCap className="h-5 w-5 text-blue-600 mr-2" />
                  Featured Courses
                </CardTitle>
                <Button
                  variant="ghost" 
                  className="text-sm flex items-center"
                  onClick={() => navigate('/student/courses')}
                >
                  View all
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
              <CardDescription>Courses tailored to your current skill level</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {featuredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    {...course}
                    onStart={handleCourseStart}
                    completionPercentage={course.completionPercentage}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card className="overflow-hidden border-t-4 border-t-purple-500">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Flame className="h-5 w-5 text-red-500 mr-2" />
                Streak & Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-100 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <Flame className="h-6 w-6 text-orange-500 mr-2" />
                    <span className="font-bold text-orange-800">Current Streak</span>
                  </div>
                  <span className="text-2xl font-bold text-orange-600">{studentData.streak.current} days</span>
                </div>
                <div className="flex justify-between items-center text-sm text-orange-700">
                  <span>Best: {studentData.streak.best} days</span>
                  <span>Last active: {studentData.streak.lastActive}</span>
                </div>
                <div className="mt-3 text-sm text-orange-600 bg-white/50 p-2 rounded border border-orange-100">
                  <p className="font-medium">Complete daily challenges to maintain your streak!</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Trophy className="h-5 w-5 text-primary mr-2" />
                    <span>Total XP</span>
                  </div>
                  <span className="font-bold">{studentData.totalXP}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <BookOpen className="h-5 w-5 text-primary mr-2" />
                    <span>Challenges Completed</span>
                  </div>
                  <span className="font-bold">{studentData.completedChallenges}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Award className="h-5 w-5 text-primary mr-2" />
                    <span>Achievements</span>
                  </div>
                  <span className="font-bold">{studentData.achievementsCount}</span>
                </div>
                
                <div className="pt-2 border-t">
                  <p className="font-medium mb-2">Skills</p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 bg-green-100 text-green-800 rounded">
                      <div className="font-bold">{studentData.skills.completed}</div>
                      <div className="text-xs">Mastered</div>
                    </div>
                    <div className="p-2 bg-blue-100 text-blue-800 rounded">
                      <div className="font-bold">{studentData.skills.unlocked}</div>
                      <div className="text-xs">In Progress</div>
                    </div>
                    <div className="p-2 bg-gray-100 text-gray-800 rounded">
                      <div className="font-bold">{studentData.skills.locked}</div>
                      <div className="text-xs">Locked</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                onClick={() => navigate('/student/skills')}
              >
                View Skill Tree
              </Button>
            </CardFooter>
          </Card>
          
          <Card className="overflow-hidden border-t-4 border-t-teal-500">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
                Industry Insights
              </CardTitle>
              <CardDescription>Latest trends in IT job market</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {featuredInsights.map(insight => (
                <InsightCard key={insight.id} {...insight} />
              ))}
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => navigate('/student/insights')}
              >
                <Lightbulb className="h-4 w-4 mr-2" />
                View All Insights
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
