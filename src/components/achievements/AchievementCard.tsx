
import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Lock, CheckCircle2 } from 'lucide-react';

export interface AchievementProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  dateUnlocked?: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
}

const rarityConfig = {
  common: {
    gradient: "from-slate-400/20 to-slate-500/20 border-slate-200/50 dark:border-slate-700/50",
    text: "text-slate-600 dark:text-slate-400",
    badge: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    iconBg: "bg-slate-100 dark:bg-slate-800",
    shadow: "shadow-slate-500/10"
  },
  uncommon: {
    gradient: "from-emerald-400/20 to-teal-500/20 border-emerald-200/50 dark:border-emerald-700/50",
    text: "text-emerald-700 dark:text-emerald-400",
    badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
    iconBg: "bg-emerald-100 dark:bg-emerald-900",
    shadow: "shadow-emerald-500/10"
  },
  rare: {
    gradient: "from-blue-400/20 to-indigo-500/20 border-blue-200/50 dark:border-blue-700/50",
    text: "text-blue-700 dark:text-blue-400",
    badge: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    iconBg: "bg-blue-100 dark:bg-blue-900",
    shadow: "shadow-blue-500/10"
  },
  epic: {
    gradient: "from-purple-400/20 to-fuchsia-500/20 border-purple-200/50 dark:border-purple-700/50",
    text: "text-purple-700 dark:text-purple-400",
    badge: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
    iconBg: "bg-purple-100 dark:bg-purple-900",
    shadow: "shadow-purple-500/10"
  },
  legendary: {
    gradient: "from-amber-400/20 to-orange-500/20 border-amber-200/50 dark:border-amber-700/50",
    text: "text-amber-700 dark:text-amber-400",
    badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    iconBg: "bg-amber-100 dark:bg-amber-900",
    shadow: "shadow-amber-500/10"
  }
};

const AchievementCard: React.FC<AchievementProps> = ({
  title,
  description,
  icon,
  unlocked,
  dateUnlocked,
  rarity
}) => {
  const config = rarityConfig[rarity];

  return (
    <Card className={cn(
      "group relative overflow-hidden transition-all duration-500",
      "border backdrop-blur-sm",
      unlocked
        ? `bg-gradient-to-br ${config.gradient} hover:-translate-y-1 hover:shadow-lg ${config.shadow}`
        : "bg-muted/30 border-dashed border-border/60 hover:border-border transition-colors opacity-80"
    )}>
      {/* Decorative background glow for unlocked items */}
      {unlocked && (
        <div className={cn(
          "absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl opacity-40 transition-opacity",
          rarity === 'legendary' ? 'bg-amber-400' :
            rarity === 'epic' ? 'bg-purple-400' :
              rarity === 'rare' ? 'bg-blue-400' :
                rarity === 'uncommon' ? 'bg-emerald-400' : 'bg-slate-300'
        )} />
      )}

      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2 z-10 relative">
        <div className={cn("p-2 rounded-xl transition-transform duration-300 group-hover:scale-110", config.iconBg)}>
          {React.cloneElement(icon as React.ReactElement, {
            className: cn("w-6 h-6", unlocked ? config.text : "text-muted-foreground")
          })}
        </div>
        <Badge variant={unlocked ? "secondary" : "outline"} className={cn("capitalize font-semibold", unlocked ? config.badge : "text-muted-foreground border-border")}>
          {rarity}
        </Badge>
      </CardHeader>

      <CardContent className="z-10 relative pt-3">
        <h3 className={cn("font-bold text-lg mb-1 leading-tight flex items-center gap-2", unlocked ? "text-foreground" : "text-muted-foreground")}>
          {title}
          {unlocked ? (
            <CheckCircle2 className={cn("w-4 h-4", config.text)} />
          ) : (
            <Lock className="w-3.5 h-3.5 opacity-50" />
          )}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {description}
        </p>
      </CardContent>

      <CardFooter className="pt-2 pb-4 text-xs font-medium z-10 relative border-t border-black/5 dark:border-white/5 mt-auto">
        {unlocked ? (
          <span className={cn("flex items-center opacity-80", config.text)}>
            Unlocked on {dateUnlocked}
          </span>
        ) : (
          <span className="flex items-center text-muted-foreground/70">
            <Lock className="mr-1 h-3 w-3" /> Locked
          </span>
        )}
      </CardFooter>
    </Card>
  );
};

export default AchievementCard;
