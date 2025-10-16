
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface AchievementProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  dateUnlocked?: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
}

const rarityStyles = {
  common: "border-gray-200 bg-gray-50",
  uncommon: "border-green-200 bg-green-50",
  rare: "border-blue-200 bg-blue-50",
  epic: "border-purple-200 bg-purple-50",
  legendary: "border-yellow-200 bg-yellow-50"
};

const rarityBadgeStyles = {
  common: "bg-gray-500",
  uncommon: "bg-green-500",
  rare: "bg-blue-500",
  epic: "bg-purple-500",
  legendary: "bg-yellow-500"
};

const AchievementCard: React.FC<AchievementProps> = ({
  title,
  description,
  icon,
  unlocked,
  dateUnlocked,
  rarity
}) => {
  return (
    <Card className={cn(
      "transition-all duration-300 overflow-hidden",
      unlocked 
        ? rarityStyles[rarity] 
        : "opacity-60 grayscale border-gray-200 bg-gray-50"
    )}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg flex items-center">
            <span className="mr-2">{icon}</span>
            {title}
          </CardTitle>
          <Badge className={cn(
            unlocked ? rarityBadgeStyles[rarity] : "bg-gray-400"
          )}>
            {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
      </CardContent>
      {unlocked && dateUnlocked && (
        <CardFooter className="pt-0 text-xs text-muted-foreground">
          Unlocked on {dateUnlocked}
        </CardFooter>
      )}
      {!unlocked && (
        <CardFooter className="pt-0 text-xs text-muted-foreground">
          Not yet unlocked
        </CardFooter>
      )}
    </Card>
  );
};

export default AchievementCard;
