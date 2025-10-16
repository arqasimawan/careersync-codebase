
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Book, Clock, Award, ExternalLink, LucideIcon } from 'lucide-react';

export interface CourseProps {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  skillId: string;
  skillName: string;
  domain: string;
  xpReward: number;
  timeEstimate: string;
  modules: number;
  completionPercentage?: number;
  instructor?: string;
  icon?: React.ReactNode;
  onStart: (id: string) => void;
}

const difficultyColors = {
  beginner: "bg-green-100 text-green-800",
  intermediate: "bg-blue-100 text-blue-800",
  advanced: "bg-purple-100 text-purple-800"
};

const domainIcons = {
  'SE': <Book className="h-5 w-5 text-blue-600" />,
  'CS': <Award className="h-5 w-5 text-green-600" />,
  'AI': <ExternalLink className="h-5 w-5 text-purple-600" />,
  'DS': <ExternalLink className="h-5 w-5 text-orange-600" />,
  'Cyber': <ExternalLink className="h-5 w-5 text-red-600" />
};

const CourseCard: React.FC<CourseProps> = ({
  id,
  title,
  description,
  difficulty,
  skillName,
  domain,
  xpReward,
  timeEstimate,
  modules,
  completionPercentage = 0,
  instructor,
  onStart
}) => {
  return (
    <Card className="h-full overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-md border-t-4 border-t-primary">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <Badge variant="outline" className="bg-primary/10 text-primary">
            {domain}
          </Badge>
          <Badge className={difficultyColors[difficulty]}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </Badge>
        </div>
        <CardTitle className="text-lg mt-2">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1">
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="flex items-center text-muted-foreground">
              <Clock className="h-4 w-4 mr-1" /> {timeEstimate}
            </span>
            <span className="flex items-center text-muted-foreground">
              <Book className="h-4 w-4 mr-1" /> {modules} modules
            </span>
          </div>
          
          {completionPercentage > 0 && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>Progress</span>
                <span>{completionPercentage}%</span>
              </div>
              <Progress value={completionPercentage} className="h-2" />
            </div>
          )}
          
          <div className="flex items-center justify-between pt-2 text-sm">
            <div className="flex items-center">
              <Award className="h-4 w-4 text-amber-500 mr-1" />
              <span className="text-amber-700">{xpReward} XP</span>
            </div>
            {instructor && (
              <span className="text-muted-foreground">by {instructor}</span>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0 pb-4">
        <Button 
          className="w-full"
          onClick={() => onStart(id)}
        >
          {completionPercentage > 0 ? 'Continue Course' : 'Start Course'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CourseCard;
