
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import InsightCard from '@/components/insights/InsightCard';
import TrendChart from '@/components/insights/TrendChart';
import { mockInsights, skillDemandData, domainGrowthData, industryDistributionData, salaryByExperienceData } from '@/data/insightsData';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  DollarSign, BriefcaseBusiness, GraduationCap, Code,
  Award, Zap, Lightbulb, Users, Building,
  TrendingUp, Newspaper, Layers, Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Helper for Bento Items
const BentoItem = ({ className, children }: { className?: string, children: React.ReactNode }) => (
  <div className={cn(
    "overflow-hidden rounded-3xl border border-border/50 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-all flex flex-col",
    className
  )}>
    {children}
  </div>
);

const InsightsPage: React.FC = () => {
  const [focusedRole, setFocusedRole] = useState<string | null>(null);

  // Extended skills to reach each level
  // Added optional chaining in usage to match any keys
  const salarySkillsMap: Record<string, string[]> = {
    "Entry Level": ["HTML/CSS", "JavaScript Basics", "SQL Fundamentals", "Version Control", "Basic Algorithms", "OOP"],
    "Junior (1-3 yrs)": ["Frontend Frameworks", "Node.js", "REST APIs", "Testing", "Data Structures", "Git Workflow"],
    "Mid-Level (4-6 yrs)": ["CI/CD", "System Design", "Performance Opt.", "Security", "Team Leadership", "Cloud Services"],
    "Senior (7-10 yrs)": ["Architecture", "Mentorship", "Tech Strategy", "Collaboration", "Scaling", "DevOps"],
    "Lead/Architect (10+ yrs)": ["Leadership", "Vision", "Organization Impact", "Strategy", "Build vs Buy"]
  };

  return (
    <DashboardLayout>
      <div className="p-2 space-y-6 max-w-[1600px] mx-auto">

        {/* Header Block */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-600 p-8 text-white shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl pointer-events-none"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                <Activity className="w-6 h-6 text-emerald-100" />
              </div>
              <h1 className="text-3xl font-bold">Market Intelligence</h1>
            </div>
            <p className="text-emerald-50 max-w-2xl text-lg opacity-90">
              Data-driven insights to guide your career. Analyze trends, salary benchmarks, and emerging technologies.
            </p>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-muted/50 p-1 rounded-xl w-full max-w-2xl grid grid-cols-4 h-12">
            <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Layers className="w-4 h-4 mr-2 hidden sm:inline" /> Overview
            </TabsTrigger>
            <TabsTrigger value="skills" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Code className="w-4 h-4 mr-2 hidden sm:inline" /> Skills
            </TabsTrigger>
            <TabsTrigger value="salary" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <DollarSign className="w-4 h-4 mr-2 hidden sm:inline" /> Salary
            </TabsTrigger>
            <TabsTrigger value="articles" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Newspaper className="w-4 h-4 mr-2 hidden sm:inline" /> News
            </TabsTrigger>
          </TabsList>

          {/* OVERVIEW TAB */}
          <TabsContent value="overview" className="animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 pb-6">
              {/* Growth Rate Chart */}
              <BentoItem className="lg:col-span-8 p-6 min-h-[400px]">
                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-emerald-500" /> Domain Growth
                    </h3>
                    <p className="text-muted-foreground text-sm">Projected annual growth rate by technology sector</p>
                  </div>
                  <div className="flex-1 w-full bg-slate-50 dark:bg-zinc-800/50 rounded-xl p-4 border border-border/30">
                    <TrendChart title="" description="" data={domainGrowthData} type="bar" />
                  </div>
                </div>
              </BentoItem>

              {/* Industry Dist - Pie */}
              <BentoItem className="lg:col-span-4 p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Building className="w-5 h-5 text-blue-500" /> Sector Split
                  </h3>
                  <p className="text-muted-foreground text-sm">Where IT jobs are located</p>
                </div>
                <div className="flex-1 min-h-[300px] flex items-center justify-center">
                  <TrendChart title="" description="" data={industryDistributionData} type="pie" />
                </div>
              </BentoItem>

              {/* Quick Salary Preview */}
              <BentoItem className="lg:col-span-12 p-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white border-none">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-2 max-w-md">
                    <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-none">Analysis</Badge>
                    <h3 className="text-2xl font-bold">Salary Trajectory</h3>
                    <p className="text-slate-300">Average compensation scales exponentially with specialized skill acquisition in the current market.</p>
                  </div>
                  <div className="flex-1 w-full h-64 bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/10">
                    <TrendChart title="" description="" data={salaryByExperienceData} type="bar" />
                  </div>
                </div>
              </BentoItem>
            </div>
          </TabsContent>

          {/* SKILLS TAB */}
          <TabsContent value="skills" className="animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 pb-6">

              {/* Demand Chart */}
              <BentoItem className="lg:col-span-12 p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold">In-Demand Technical Skills</h3>
                  <p className="text-muted-foreground">Based on analysis of 50,000+ job postings in the last quarter.</p>
                </div>
                <div className="h-80 w-full">
                  <TrendChart title="" description="" data={skillDemandData} type="bar" />
                </div>
              </BentoItem>

              {/* Emerging Tech */}
              <BentoItem className="lg:col-span-6 p-0">
                <div className="p-6 border-b border-border/50 bg-green-50/50 dark:bg-green-900/10">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-green-700 dark:text-green-400">
                    <Zap className="w-5 h-5" /> Emerging Tech
                  </h3>
                  <p className="text-sm text-muted-foreground">Fastest growing areas this year</p>
                </div>
                <div className="p-4">
                  <ul className="space-y-3">
                    {[
                      { name: "Generative AI", val: "+187%" },
                      { name: "Quantum Computing", val: "+156%" },
                      { name: "Edge Computing", val: "+103%" },
                      { name: "Web3 & Blockchain", val: "+78%" },
                      { name: "Low-Code Platforms", val: "+65%" }
                    ].map(item => (
                      <li key={item.name} className="flex justify-between items-center p-3 rounded-lg hover:bg-muted/50 transition-colors">
                        <span className="font-medium">{item.name}</span>
                        <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200 font-bold">{item.val}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </BentoItem>

              {/* Declining Tech */}
              <BentoItem className="lg:col-span-6 p-0">
                <div className="p-6 border-b border-border/50 bg-red-50/50 dark:bg-red-900/10">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-red-700 dark:text-red-400">
                    <TrendingUp className="w-5 h-5 rotate-180" /> Declining Demand
                  </h3>
                  <p className="text-sm text-muted-foreground">Technologies with decreasing relevance</p>
                </div>
                <div className="p-4">
                  <ul className="space-y-3">
                    {[
                      { name: "Flash", val: "-89%" },
                      { name: "SVN", val: "-48%" },
                      { name: "jQuery", val: "-42%" },
                      { name: "COBOL", val: "-35%" },
                      { name: "SOAP APIs", val: "-32%" }
                    ].map(item => (
                      <li key={item.name} className="flex justify-between items-center p-3 rounded-lg hover:bg-muted/50 transition-colors">
                        <span className="font-medium text-muted-foreground">{item.name}</span>
                        <span className="text-red-500 font-medium text-sm">{item.val}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </BentoItem>
            </div>
          </TabsContent>

          {/* SALARY TAB */}
          <TabsContent value="salary" className="animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6">

              {/* Interactive Salary Guide */}
              <BentoItem className="lg:col-span-8 p-8 border-t-4 border-t-emerald-500">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <DollarSign className="w-6 h-6 text-emerald-600" /> Compensation Guide
                  </h3>
                  <p className="text-muted-foreground">Interactive salary benchmarks by experience level. Hover for details.</p>
                </div>

                <div className="space-y-6">
                  <TooltipProvider>
                    {salaryByExperienceData.map((level) => (
                      <Tooltip key={level.name}>
                        <TooltipTrigger asChild>
                          <div
                            className="group cursor-pointer relative"
                            onMouseEnter={() => setFocusedRole(level.name)}
                            onMouseLeave={() => setFocusedRole(null)}
                          >
                            <div className="flex justify-between items-center mb-2 text-sm">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" style={{ borderColor: level.color, color: level.color }}>{level.name}</Badge>
                              </div>
                              <span className="font-bold text-lg">${level.value.toLocaleString()}</span>
                            </div>
                            <div className="h-4 w-full bg-muted/40 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-700 ease-out group-hover:brightness-110"
                                style={{
                                  width: `${(level.value / 185000) * 100}%`,
                                  backgroundColor: level.color,
                                  boxShadow: focusedRole === level.name ? `0 0 12px ${level.color}` : 'none'
                                }}
                              ></div>
                            </div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="left" className="p-4 max-w-xs shadow-xl border-border/50 backdrop-blur-md bg-white/95">
                          <p className="font-bold mb-2 text-primary">{level.name} Requirements</p>
                          <div className="grid grid-cols-1 gap-1">
                            {/* Added optional chaining here just in case */}
                            {salarySkillsMap[level.name]?.map(s => (
                              <div key={s} className="text-xs flex items-center gap-1.5 text-muted-foreground">
                                <div className="w-1 h-1 rounded-full bg-emerald-500"></div> {s}
                              </div>
                            ))}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </TooltipProvider>
                </div>
              </BentoItem>

              {/* Info Cards */}
              <div className="lg:col-span-4 space-y-4">
                <Card className="p-5 border-l-4 border-l-blue-500 bg-blue-50/30 dark:bg-blue-900/10">
                  <h4 className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-2 mb-3">
                    <BriefcaseBusiness className="w-4 h-4" /> Top Paying Fields
                  </h4>
                  <ul className="space-y-2 text-sm">
                    {[
                      { name: "Cybersecurity", pay: "$145k" },
                      { name: "Cloud Arch.", pay: "$142k" },
                      { name: "AI/ML Eng.", pay: "$138k" }
                    ].map(i => (
                      <li key={i.name} className="flex justify-between border-b border-blue-100 last:border-0 pb-1 last:pb-0 border-dashed">
                        <span>{i.name}</span>
                        <span className="font-semibold text-blue-700">{i.pay}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-5 border-l-4 border-l-purple-500 bg-purple-50/30 dark:bg-purple-900/10">
                  <h4 className="font-bold text-purple-700 dark:text-purple-300 flex items-center gap-2 mb-3">
                    <GraduationCap className="w-4 h-4" /> Degree Premium
                  </h4>
                  <ul className="space-y-2 text-sm">
                    {[
                      { name: "Bachelor's", val: "+25%" },
                      { name: "Master's", val: "+42%" },
                      { name: "Ph.D.", val: "+65%" }
                    ].map(i => (
                      <li key={i.name} className="flex justify-between border-b border-purple-100 last:border-0 pb-1 last:pb-0 border-dashed">
                        <span>{i.name}</span>
                        <span className="font-semibold text-purple-700">{i.val}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-5 border-l-4 border-l-amber-500 bg-amber-50/30 dark:bg-amber-900/10">
                  <h4 className="font-bold text-amber-700 dark:text-amber-300 flex items-center gap-2 mb-3">
                    <Lightbulb className="w-4 h-4" /> Pro Tips
                  </h4>
                  <div className="space-y-3 text-xs">
                    <div className="flex gap-2">
                      <Award className="w-4 h-4 text-amber-600 shrink-0" />
                      <p><strong>Certifications</strong> can boost salary by 5-15%.</p>
                    </div>
                    <div className="flex gap-2">
                      <Users className="w-4 h-4 text-amber-600 shrink-0" />
                      <p><strong>Referrals</strong> often lead to higher starting offers.</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* ARTICLES TAB */}
          <TabsContent value="articles" className="animate-in fade-in-50 slide-in-from-bottom-2 duration-500 pb-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr">
              {mockInsights.map(insight => (
                <InsightCard key={insight.id} {...insight} />
              ))}
            </div>

            <div className="flex justify-center mt-8">
              <Button variant="outline" className="rounded-full">Load More Articles</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default InsightsPage;
