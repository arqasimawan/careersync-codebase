
import React from 'react';
import { cn } from '@/lib/utils';
import { 
  LockIcon, 
  CheckIcon, 
  CodeIcon, 
  ServerIcon, 
  BrainIcon, 
  BarChart3Icon, 
  ShieldIcon,
  InfoIcon 
} from 'lucide-react';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export interface SkillNodeProps {
  id: string;
  title: string;
  description: string;
  domain: string;
  status: 'locked' | 'unlocked' | 'completed';
  level: number;
  xp: number;
  onClick: (id: string) => void;
  position: { x: number; y: number };
  size?: number;
}

export const domainColors = {
  "SE": "domain-se",
  "CS": "domain-cs",
  "AI": "domain-ai",
  "DS": "domain-ds",
  "Cyber": "domain-cyber",
};

// Map domains to appropriate icons
const getDomainIcon = (domain: string, size: number = 24) => {
  switch(domain) {
    case 'SE':
      return <CodeIcon size={size} />;
    case 'CS':
      return <ServerIcon size={size} />;
    case 'AI':
      return <BrainIcon size={size} />;
    case 'DS':
      return <BarChart3Icon size={size} />;
    case 'Cyber':
      return <ShieldIcon size={size} />;
    default:
      return <CodeIcon size={size} />;
  }
};

const SkillNode: React.FC<SkillNodeProps> = ({
  id,
  title,
  description,
  domain,
  status,
  level,
  xp,
  onClick,
  position,
  size = 60,
}) => {
  const domainColor = domainColors[domain as keyof typeof domainColors] || "primary";
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div 
            className={cn(
              "absolute rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-lg border-2",
              status === 'locked' 
                ? 'bg-gray-100 text-gray-500 hover:bg-gray-200 border-gray-300' 
                : status === 'completed'
                  ? `bg-green-500 text-white border-green-600 hover:bg-green-600`
                  : `bg-${domainColor} text-white border-${domainColor}-dark hover:brightness-110`
            )}
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              width: `${size}px`,
              height: `${size}px`,
              transform: 'translate(-50%, -50%)',
              zIndex: 10,
            }}
            onClick={() => status !== 'locked' && onClick(id)}
          >
            {status === 'locked' ? (
              <LockIcon size={24} className="text-gray-500" />
            ) : status === 'completed' ? (
              <CheckIcon size={24} className="text-white" />
            ) : (
              getDomainIcon(domain, 24)
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs bg-white border shadow-lg p-4 z-50">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-bold text-lg">{title}</p>
              <span className={`text-xs px-2 py-1 rounded-full ${
                status === 'locked' 
                  ? 'bg-gray-200 text-gray-700' 
                  : status === 'completed' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-blue-100 text-blue-700'
              }`}>
                {status === 'locked' ? 'Locked' : status === 'completed' ? 'Completed' : 'In Progress'}
              </span>
            </div>
            
            <p className="text-sm text-gray-600">{description}</p>
            
            {status !== 'locked' && (
              <div className="text-xs mt-2 space-y-2 bg-gray-50 p-2 rounded border border-gray-100">
                <p className="flex items-center">
                  <span className="font-medium min-w-20">Domain:</span> 
                  <span className="flex items-center">
                    {getDomainIcon(domain, 14)}
                    <span className="ml-1">{domain}</span>
                  </span>
                </p>
                <p className="flex items-center"><span className="font-medium min-w-20">Level:</span> {level}</p>
                <p className="flex items-center"><span className="font-medium min-w-20">XP:</span> {xp}</p>
              </div>
            )}
            
            {status === 'locked' && (
              <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-md">
                <p className="text-xs text-amber-700 font-medium flex items-center">
                  <InfoIcon size={14} className="mr-1" /> 
                  How to unlock:
                </p>
                <ul className="text-xs text-amber-600 mt-1 space-y-1 pl-5 list-disc">
                  <li>Complete all skills from level {level - 1}</li>
                  <li>Earn at least {level * 100} XP points</li>
                  <li>Finish prerequisites in the skill tree</li>
                </ul>
              </div>
            )}

            {status === 'completed' && (
              <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-md">
                <p className="text-xs text-green-700 font-medium flex items-center">
                  <CheckIcon size={14} className="mr-1" /> 
                  Completed:
                </p>
                <p className="text-xs text-green-600 mt-1">
                  You've mastered this skill. Great job!
                </p>
              </div>
            )}
            
            {status === 'unlocked' && (
              <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-xs text-blue-700 font-medium flex items-center">
                  <InfoIcon size={14} className="mr-1" /> 
                  Next steps:
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  Complete challenges for this skill to gain mastery.
                </p>
              </div>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default SkillNode;
