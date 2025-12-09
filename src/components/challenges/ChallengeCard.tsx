
import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Award, Code, BarChart3, ArrowRight, Shield, Brain, Server, CheckCircle2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils'; // Assuming you have a utils folder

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

const difficultyConfig = {
  easy: { color: 'text-green-600 bg-green-50 border-green-200', label: 'Easy' },
  medium: { color: 'text-amber-600 bg-amber-50 border-amber-200', label: 'Medium' },
  hard: { color: 'text-red-600 bg-red-50 border-red-200', label: 'Hard' }
};

const domainIcons: Record<string, React.ReactNode> = {
  'SE': <Code className="h-3.5 w-3.5" />,
  'CS': <Server className="h-3.5 w-3.5" />,
  'AI': <Brain className="h-3.5 w-3.5" />,
  'DS': <BarChart3 className="h-3.5 w-3.5" />,
  'Cyber': <Shield className="h-3.5 w-3.5" />,
  'All': <Code className="h-3.5 w-3.5" />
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
  const isStarted = completionPercentage > 0;
  const isCompleted = completionPercentage === 100;

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg border border-border/60 bg-card hover:border-primary/50 flex flex-col h-full rounded-xl">
      {/* Decorative gradient blob */}
      <div className="absolute -right-12 -top-12 h-24 w-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />

      <CardHeader className="pb-3 space-y-3">
        <div className="flex justify-between items-start gap-2 z-10">
          <Badge variant="outline" className={cn("capitalize px-2 py-0.5 text-[10px] font-semibold border", difficultyConfig[difficulty].color)}>
            {difficultyConfig[difficulty].label}
          </Badge>
          <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-full border border-border/50">
            <span className={cn("text-primary")}>{domainIcons[domain] || domainIcons['All']}</span>
            {domain}
          </div>
        </div>

        <div>
          <CardTitle className="text-lg font-bold leading-tight group-hover:text-primary transition-colors line-clamp-1">{title}</CardTitle>
          <p className="text-xs text-muted-foreground mt-1 font-medium">{skillName}</p>
        </div>
      </CardHeader>

      <CardContent className="flex-grow z-10 pb-2">
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4 leading-relaxed">{description}</p>

        {isPending && (
          <div className="mb-4 p-2.5 bg-amber-50/50 dark:bg-amber-900/20 rounded-lg text-xs text-amber-700 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60 flex gap-2 items-start">
            <Clock className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block mb-0.5">Under Review</span>
              Your submission is waiting for approval.
            </div>
          </div>
        )}

        {isStarted && !isCompleted && !isPending && (
          <div className="mb-4 space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-primary">Progress</span>
              <span className="text-muted-foreground">{completionPercentage}%</span>
            </div>
            <Progress value={completionPercentage} className="h-1.5 bg-muted" />
          </div>
        )}

        {isCompleted && (
          <div className="mb-4 p-2.5 bg-green-50/50 dark:bg-green-900/20 rounded-lg text-xs border border-green-200/60 dark:border-green-800/60">
            <div className="flex items-center justify-between text-green-700 dark:text-green-400">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Challenge Completed</span>
              </div>
              {feedback && (
                <button onClick={() => setShowFeedback(!showFeedback)} className="underline hover:text-green-800">
                  {showFeedback ? 'Hide' : 'Feedback'}
                </button>
              )}
            </div>
            {feedback && showFeedback && (
              <div className="mt-2 text-green-800 dark:text-green-300 pl-6 border-l-2 border-green-300 dark:border-green-700">
                "{feedback}"
              </div>
            )}
          </div>
        )}

        <div className="flex items-center gap-4 mt-auto pt-2 border-t border-border/40">
          <div className="flex items-center text-xs font-medium text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/10 px-2 py-1 rounded">
            <Award className="h-3.5 w-3.5 mr-1.5" />
            +{xpReward} XP
          </div>

          <div className="flex items-center text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5 mr-1.5" />
            {timeEstimate}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-2 pb-4 px-6 z-10">
        <Button
          className={cn(
            "w-full transition-all text-xs font-semibold h-9 shadow-sm",
            isCompleted
              ? "bg-secondary text-secondary-foreground hover:bg-secondary/90 border-transparent" // Review style
              : "bg-primary text-primary-foreground hover:bg-primary/90 hover:translate-y-[-1px] hover:shadow-md" // Primary action
          )}
          onClick={() => onStart(id)}
          disabled={isPending}
          variant={isCompleted ? "outline" : "default"}
        >
          {isPending ? (
            'Processing...'
          ) : isCompleted ? (
            <>Review Solution <ArrowRight className="ml-2 w-3.5 h-3.5" /></>
          ) : isStarted ? (
            <>Continue Challenge <ArrowRight className="ml-2 w-3.5 h-3.5" /></>
          ) : (
            <>Begin Challenge <ArrowRight className="ml-2 w-3.5 h-3.5" /></>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ChallengeCard;
