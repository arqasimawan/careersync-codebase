
import React from 'react';
import { cn } from '@/lib/utils';
import { Trophy } from 'lucide-react';

interface XPProgressProps {
  currentXP: number;
  levelXP: number;
  level: number;
  className?: string;
}

const XPProgress: React.FC<XPProgressProps> = ({
  currentXP,
  levelXP,
  level,
  className
}) => {
  // Calculate the percentage of XP for the current level
  const percentage = Math.min(100, (currentXP / levelXP) * 100);
  
  return (
    <div className={cn("rounded-lg bg-muted p-4", className)}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center">
          <Trophy className="h-5 w-5 text-yellow-500 mr-2" />
          <span className="font-bold">Level {level}</span>
        </div>
        <div className="text-sm text-muted-foreground">
          {currentXP}/{levelXP} XP
        </div>
      </div>
      
      <div className="w-full bg-muted-foreground/20 rounded-full h-3 overflow-hidden">
        <div 
          className="xp-fill h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
          style={{ 
            '--fill-percent': `${percentage}%` 
          } as React.CSSProperties}
        ></div>
      </div>
      
      <div className="mt-2 text-xs text-muted-foreground text-right">
        {Math.ceil(levelXP - currentXP)} XP until Level {level + 1}
      </div>
    </div>
  );
};

export default XPProgress;
