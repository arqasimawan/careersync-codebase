
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Award, Code, BarChart, ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export interface ChallengeProps {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  skillId: string;
  skillName: string;
  domain: string;
  xpReward: number;
  timeEstimate: string;
  completionPercentage?: number;
  isPending?: boolean;
  feedback?: string;
  onStart: (id: string) => void;
}

const difficultyColors = {
  easy: 'bg-green-500',
  medium: 'bg-yellow-500',
  hard: 'bg-red-500'
};

const domainIcons = {
  'SE': <Code className="h-4 w-4 mr-1 text-blue-600" />,
  'CS': <BarChart className="h-4 w-4 mr-1 text-green-600" />,
  'AI': <BarChart className="h-4 w-4 mr-1 text-purple-600" />,
  'DS': <BarChart className="h-4 w-4 mr-1 text-orange-600" />,
  'Cyber': <BarChart className="h-4 w-4 mr-1 text-red-600" />,
};

const ChallengeCard: React.FC<ChallengeProps> = ({
  id,
  title,
  description,
  difficulty,
  skillName,
  domain,
  xpReward,
  timeEstimate,
  completionPercentage = 0,
  isPending = false,
  feedback,
  onStart
}) => {
  const [showFeedback, setShowFeedback] = useState(false);
  const domainIcon = domainIcons[domain as keyof typeof domainIcons] || <Code className="h-4 w-4 mr-1 text-primary" />;
  const isStarted = completionPercentage > 0;
  const isCompleted = completionPercentage === 100;
  
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg border-t-2 border-t-blue-500 h-full flex flex-col">
      <CardHeader className="pb-3 space-y-2">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-xl line-clamp-1">{title}</CardTitle>
          <Badge className={difficultyColors[difficulty]}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </Badge>
        </div>
        <div className="flex items-center gap-1 mb-1">
          {domainIcon}
          <Badge variant="outline" className="mr-1">{domain}</Badge>
          <span className="text-xs text-muted-foreground">{skillName}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm line-clamp-3 mb-3">{description}</p>
        {isPending && (
          <div className="mb-3 p-2 bg-yellow-50 rounded text-sm text-yellow-700 border border-yellow-200">
            <div className="flex items-center">
              <Badge className="bg-yellow-500 mr-2">Pending Review</Badge>
              <span>Submission awaiting admin approval. Resubmission disabled.</span>
            </div>
          </div>
        )}
        
        {isStarted && !isCompleted && (
          <div className="mb-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-blue-700">Progress</span>
              <span className="text-blue-700">{completionPercentage}%</span>
            </div>
            <Progress value={completionPercentage} className="h-2" />
          </div>
        )}
        
        {isCompleted && (
          <div className="mb-3 p-2 bg-green-50 rounded text-sm text-green-700 border border-green-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Badge className="bg-green-500 mr-2">Completed</Badge>
                <span>Well done!</span>
              </div>
              {feedback && (
                <button
                  type="button"
                  onClick={() => setShowFeedback((s) => !s)}
                  className="text-green-800 underline underline-offset-2 hover:text-green-900"
                >
                  {showFeedback ? 'Hide Feedback' : 'View Feedback'}
                </button>
              )}
            </div>
            {feedback && showFeedback && (
              <div className="mt-2 text-green-900 bg-white/60 p-2 rounded">
                <div className="text-xs font-medium">Admin feedback</div>
                <div className="text-sm">{feedback}</div>
              </div>
            )}
          </div>
        )}
        
        <div className="flex items-center gap-4 mt-4">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center">
                  <Award className="h-4 w-4 mr-1 text-amber-500" />
                  <span className="text-sm font-medium">{xpReward} XP</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">Earn {xpReward} XP by completing this challenge</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{timeEstimate}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">Estimated time to complete this challenge</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 py-3 mt-auto">
        <Button 
          className={`w-full ${isStarted && !isCompleted ? 'bg-blue-600 hover:bg-blue-700' : isCompleted ? 'bg-green-600 hover:bg-green-700' : ''}`}
          onClick={() => onStart(id)}
          size="sm"
          disabled={isPending}
        >
          {isStarted && !isCompleted ? (
            <>
              <ArrowRight className="h-4 w-4 mr-2" />
              {isPending ? 'Awaiting Review' : 'Continue Challenge'}
            </>
          ) : isCompleted ? (
            <>
              <ArrowRight className="h-4 w-4 mr-2" />
              Review Challenge
            </>
          ) : (
            <>
              <Code className="h-4 w-4 mr-2" />
              {isPending ? 'Awaiting Review' : 'Start Challenge'}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ChallengeCard;
