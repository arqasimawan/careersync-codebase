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
  DollarSign, TrendingUp, BriefcaseBusiness, GraduationCap, Code, 
  Star, Award, Zap, Lightbulb, BookOpen, Users, Building, Database
} from 'lucide-react';

const InsightsPage: React.FC = () => {
  const [focusedRole, setFocusedRole] = useState<string | null>(null);
  
  // Extended skills to reach each level
  const salarySkillsMap = {
    "Entry Level": [
      "HTML/CSS", "JavaScript Basics", "SQL Fundamentals", "Version Control",
      "Basic Algorithms", "Object-Oriented Programming Basics"
    ],
    "Junior (1-3 yrs)": [
      "Frontend Framework (React/Vue/Angular)", "Node.js", "RESTful APIs",
      "Testing", "Data Structures", "Git Workflow"
    ],
    "Mid-Level (4-6 yrs)": [
      "CI/CD", "System Design", "Performance Optimization", "Security Practices",
      "Team Leadership", "Database Optimization", "Cloud Services"
    ],
    "Senior (7-10 yrs)": [
      "Architecture Design", "Mentorship", "Technical Strategy", 
      "Cross-team Collaboration", "Advanced System Design", "DevOps"
    ],
    "Lead/Architect (10+ yrs)": [
      "Engineering Leadership", "Large-scale System Design", "Technical Vision",
      "Organization-wide Impact", "Strategic Planning", "Build vs Buy Decision Making"
    ]
  };
  
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-2">Industry Insights</h1>
      <p className="text-muted-foreground mb-6">
        Stay up-to-date with the latest trends and demands in the IT industry.
      </p>
      
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Market Overview</TabsTrigger>
          <TabsTrigger value="skills">In-Demand Skills</TabsTrigger>
          <TabsTrigger value="salary">Salary Guide</TabsTrigger>
          <TabsTrigger value="articles">Latest Articles</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <TrendChart 
              title="Domain Growth Rate" 
              description="Annual growth rate by technology domain (%)"
              data={domainGrowthData}
              type="bar"
            />
            
            <TrendChart
              title="Industry Distribution"
              description="IT job distribution across industries"
              data={industryDistributionData}
              type="pie"
            />
            
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Average Salary by Experience</CardTitle>
                <CardDescription>Annual salary trends in IT roles (USD)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <TrendChart
                    title=""
                    description=""
                    data={salaryByExperienceData}
                    type="bar"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="skills">
          <Card>
            <CardHeader>
              <CardTitle>Most In-Demand Technical Skills</CardTitle>
              <CardDescription>Based on job postings in the last 3 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <TrendChart
                  title=""
                  description=""
                  data={skillDemandData}
                  type="bar"
                />
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Emerging Technologies</CardTitle>
                <CardDescription>Fastest growing technology areas</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center">
                    <span>Generative AI</span>
                    <span className="text-green-600 font-medium">+187%</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Quantum Computing</span>
                    <span className="text-green-600 font-medium">+156%</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Edge Computing</span>
                    <span className="text-green-600 font-medium">+103%</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Web3 & Blockchain</span>
                    <span className="text-green-600 font-medium">+78%</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Low-Code Platforms</span>
                    <span className="text-green-600 font-medium">+65%</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Declining Technologies</CardTitle>
                <CardDescription>Technologies with decreasing demand</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center">
                    <span>jQuery</span>
                    <span className="text-red-600 font-medium">-42%</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Flash</span>
                    <span className="text-red-600 font-medium">-89%</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>COBOL</span>
                    <span className="text-red-600 font-medium">-35%</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>SVN</span>
                    <span className="text-red-600 font-medium">-48%</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>SOAP APIs</span>
                    <span className="text-red-600 font-medium">-32%</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="salary" className="space-y-6">
          <Card className="overflow-hidden border-t-4 border-t-green-500">
            <CardHeader>
              <CardTitle className="flex items-center">
                <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                IT Career Salary Guide
              </CardTitle>
              <CardDescription>
                Hover over the salary bars to see the skills required for each level
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-10">
                <div className="space-y-4">
                  <TooltipProvider>
                    {salaryByExperienceData.map((level) => (
                      <Tooltip key={level.name}>
                        <TooltipTrigger asChild>
                          <div 
                            className="relative mb-4 cursor-pointer"
                            onMouseEnter={() => setFocusedRole(level.name)}
                            onMouseLeave={() => setFocusedRole(null)}
                          >
                            <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center">
                                <Badge className="mr-2" style={{ backgroundColor: level.color }}>
                                  {level.name}
                                </Badge>
                              </div>
                              <span className="font-bold text-green-700">${level.value.toLocaleString()}</span>
                            </div>
                            <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full transition-all duration-500"
                                style={{ 
                                  width: `${(level.value / 185000) * 100}%`,
                                  background: `linear-gradient(90deg, ${level.color}99, ${level.color})`,
                                  boxShadow: focusedRole === level.name ? `0 0 10px ${level.color}` : 'none'
                                }}
                              ></div>
                            </div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="right" className="w-64 p-3">
                          <div className="space-y-2">
                            <div className="font-semibold">{level.name} Skills:</div>
                            <div className="grid grid-cols-2 gap-1">
                              {salarySkillsMap[level.name as keyof typeof salarySkillsMap].map((skill, idx) => (
                                <div key={idx} className="flex items-center text-sm">
                                  <Star className="h-3 w-3 mr-1 text-amber-500" />
                                  <span>{skill}</span>
                                </div>
                              ))}
                            </div>
                            <div className="text-xs mt-2 pt-2 border-t border-gray-200">
                              Gain these skills to qualify for this salary range
                            </div>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </TooltipProvider>
                </div>
              </div>
              
              <div className="grid gap-4 md:grid-cols-3">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <div className="flex items-center mb-2">
                    <BriefcaseBusiness className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="font-medium text-blue-800">Most Lucrative Fields</h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                      <span>Cybersecurity</span>
                      <span className="font-medium text-blue-700">$145k</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Cloud Architecture</span>
                      <span className="font-medium text-blue-700">$142k</span>
                    </li>
                    <li className="flex justify-between">
                      <span>AI/ML Engineering</span>
                      <span className="font-medium text-blue-700">$138k</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                  <div className="flex items-center mb-2">
                    <GraduationCap className="h-5 w-5 text-purple-600 mr-2" />
                    <h3 className="font-medium text-purple-800">Education Impact</h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                      <span>Bachelor's</span>
                      <span className="font-medium text-purple-700">+25%</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Master's</span>
                      <span className="font-medium text-purple-700">+42%</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Ph.D.</span>
                      <span className="font-medium text-purple-700">+65%</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                  <div className="flex items-center mb-2">
                    <Zap className="h-5 w-5 text-green-600 mr-2" />
                    <h3 className="font-medium text-green-800">Career Accelerators</h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                      <span>Open Source</span>
                      <span className="font-medium text-green-700">+18%</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Technical Writing</span>
                      <span className="font-medium text-green-700">+12%</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Mentorship</span>
                      <span className="font-medium text-green-700">+15%</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-100">
                <div className="flex items-center mb-3">
                  <Lightbulb className="h-5 w-5 text-amber-600 mr-2" />
                  <h3 className="font-medium text-amber-800">Salary Maximizing Tips</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-1 rounded-full mr-2 mt-0.5">
                      <Award className="h-4 w-4 text-amber-700" />
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Get certified</span>
                      <p className="text-amber-700">Industry certifications can increase salary by 5-15%</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-1 rounded-full mr-2 mt-0.5">
                      <Code className="h-4 w-4 text-amber-700" />
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Build a portfolio</span>
                      <p className="text-amber-700">Showcasing projects can boost offers by 10-20%</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-1 rounded-full mr-2 mt-0.5">
                      <Users className="h-4 w-4 text-amber-700" />
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Network effectively</span>
                      <p className="text-amber-700">Referrals often lead to 7-15% higher offers</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-amber-100 p-1 rounded-full mr-2 mt-0.5">
                      <Building className="h-4 w-4 text-amber-700" />
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Target growing companies</span>
                      <p className="text-amber-700">Startup equity can be worth 2-3x base salary</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="articles">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockInsights.map(insight => (
              <InsightCard key={insight.id} {...insight} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default InsightsPage;
