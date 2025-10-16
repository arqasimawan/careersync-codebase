
import React, { useEffect, useState, useRef, useMemo } from 'react';
import SkillNode, { SkillNodeProps, domainColors } from './SkillNode';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { domainSkills } from '@/data/skillsData';
import { BookIcon, CodeIcon, ServerIcon, BrainIcon, BarChart3Icon, ShieldIcon } from 'lucide-react';
import { useChallenges, useSubmissions } from '@/services/api';
import { mockChallenges } from '@/data/challengesData';
import { useAuth } from '@/contexts/AuthContext';

// Type for a connection between skill nodes
interface SkillConnection {
  from: string;
  to: string;
  active: boolean;
  domain: string;
}

// Type for the domain filter
type DomainFilter = 'All' | 'SE' | 'CS' | 'AI' | 'DS' | 'Cyber';

const getDomainInfo = (domain: string) => {
  const icons = {
    'SE': <CodeIcon size={16} className="text-blue-600" />,
    'CS': <ServerIcon size={16} className="text-green-600" />,
    'AI': <BrainIcon size={16} className="text-purple-600" />,
    'DS': <BarChart3Icon size={16} className="text-orange-600" />,
    'Cyber': <ShieldIcon size={16} className="text-red-600" />,
    'All': <BookIcon size={16} />
  };

  const colors = {
    'SE': 'from-blue-500 to-blue-600',
    'CS': 'from-green-500 to-green-600',
    'AI': 'from-purple-500 to-purple-600',
    'DS': 'from-orange-500 to-orange-600',
    'Cyber': 'from-red-500 to-red-600',
    'All': 'from-gray-500 to-gray-600'
  };

  const names = {
    'SE': 'Software Engineering',
    'CS': 'Computer Science',
    'AI': 'Artificial Intelligence',
    'DS': 'Data Science',
    'Cyber': 'Cybersecurity',
    'All': 'All Skills'
  };

  return {
    icon: icons[domain as keyof typeof icons] || icons.All,
    color: colors[domain as keyof typeof colors] || colors.All,
    name: names[domain as keyof typeof names] || 'Unknown'
  };
};

const SkillTree: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<DomainFilter>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillNodeProps | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [connections, setConnections] = useState<SkillConnection[]>([]);
  const treeContainerRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { data: challenges = [] } = useChallenges(mockChallenges);
  const { data: submissions = [] } = useSubmissions([]);
  const mySubs = useMemo(() => {
    if (!user) return submissions;
    return submissions.filter((s) => s.userEmail === user.email);
  }, [submissions, user]);

  // Map challenge -> skillId
  const challengeSkillId = useMemo(() => {
    const m = new Map<string, string>();
    challenges.forEach((c) => m.set(c.id, c.skillId));
    return m;
  }, [challenges]);

  // Completed skills from successful submissions
  const completedSkillIds = useMemo(() => {
    const set = new Set<string>();
    mySubs.filter((s) => s.status === 'success').forEach((s) => {
      const sid = challengeSkillId.get(s.challengeId);
      if (sid) set.add(sid);
    });
    return set;
  }, [mySubs, challengeSkillId]);

  // Compute progressive unlocking per domain: first level unlocked; next unlocks only when previous completed
  const computeDomainSkills = (domainKey: string) => {
    const base = domainSkills[domainKey] || [];
    const byLevel: Record<number, string[]> = {};
    base.forEach((s) => {
      byLevel[s.level] = byLevel[s.level] || [];
      byLevel[s.level].push(s.id);
    });
    const isCompleted = (id: string) => {
      const s = base.find((x) => x.id === id);
      return (s?.status === 'completed') || completedSkillIds.has(id);
    };
    const allPrevCompleted = (level: number) => {
      if (level <= 1) return true;
      const prevIds = byLevel[level - 1] || [];
      return prevIds.length > 0 && prevIds.every(isCompleted);
    };
    return base.map((skill) => {
      const comp = isCompleted(skill.id);
      const status = comp ? 'completed' : allPrevCompleted(skill.level) ? 'unlocked' : 'locked';
      return { ...skill, status };
    });
  };

  // Get skills for current domain with dynamic statuses
  const visibleSkills = useMemo(() => {
    if (selectedDomain === 'All') {
      return ['SE', 'CS', 'AI', 'DS', 'Cyber'].flatMap((d) => computeDomainSkills(d));
    }
    return computeDomainSkills(selectedDomain);
  }, [selectedDomain, completedSkillIds]);
  
  // Generate connections between skills
  useEffect(() => {
    // Only regenerate connections when domain changes or on first load
    const newConnections: SkillConnection[] = [];
    
    // Skills are organized in levels, we connect each skill to any skill in the previous level
    visibleSkills.forEach((skill) => {
      const previousLevelSkills = visibleSkills.filter(s => s.level === skill.level - 1);
      
      previousLevelSkills.forEach(prevSkill => {
        newConnections.push({
          from: prevSkill.id,
          to: skill.id,
          active: prevSkill.status !== 'locked' && skill.status !== 'locked',
          domain: skill.domain
        });
      });
    });
    
    setConnections(newConnections);
  }, [selectedDomain, visibleSkills]);
  
  // Handle skill click
  const handleSkillClick = (id: string) => {
    const skill = visibleSkills.find(s => s.id === id);
    if (skill && skill.status !== 'locked') {
      // Create a complete SkillNodeProps object by adding the onClick handler
      const skillWithOnClick: SkillNodeProps = {
        ...skill,
        onClick: handleSkillClick
      };
      setSelectedSkill(skillWithOnClick);
      setDialogOpen(true);
    }
  };

  // Render connections between skills
  const renderConnections = () => {
    if (!treeContainerRef.current) return null;
    
    return connections.map((connection, index) => {
      const fromSkill = visibleSkills.find(s => s.id === connection.from);
      const toSkill = visibleSkills.find(s => s.id === connection.to);
      
      if (!fromSkill || !toSkill) return null;
      
      const fromPos = fromSkill.position;
      const toPos = toSkill.position;
      
      // Calculate line coordinates
      const dx = toPos.x - fromPos.x;
      const dy = toPos.y - fromPos.y;
      const length = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      
      // Get domain color class
      const domain = connection.domain;
      const domainColorClass = `skill-connector-${domain.toLowerCase()}`;
      
      return (
        <div 
          key={`connection-${index}`}
          className={`skill-connector ${connection.active ? 'active' : ''} ${domainColorClass}`}
          style={{
            left: `${fromPos.x}px`,
            top: `${fromPos.y}px`,
            width: `${length}px`,
            height: '3px',
            transformOrigin: '0 0',
            transform: `rotate(${angle}deg)`,
          }}
        />
      );
    });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border">
        <h2 className="text-2xl font-bold">Skill Tree</h2>
        <Tabs defaultValue="All" value={selectedDomain} onValueChange={(value) => setSelectedDomain(value as DomainFilter)}>
          <TabsList className="bg-gray-100 p-1">
            <TabsTrigger value="All" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-gray-700 data-[state=active]:to-gray-900 data-[state=active]:text-white">
              <BookIcon size={16} />
              <span>All Skills</span>
            </TabsTrigger>
            
            <TabsTrigger value="SE" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-500 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <CodeIcon size={16} />
              <span>Software Engineering</span>
            </TabsTrigger>
            
            <TabsTrigger value="CS" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-green-500 data-[state=active]:to-green-700 data-[state=active]:text-white">
              <ServerIcon size={16} />
              <span>Computer Science</span>
            </TabsTrigger>
            
            <TabsTrigger value="AI" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-500 data-[state=active]:to-purple-700 data-[state=active]:text-white">
              <BrainIcon size={16} />
              <span>AI</span>
            </TabsTrigger>
            
            <TabsTrigger value="DS" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-orange-500 data-[state=active]:to-orange-700 data-[state=active]:text-white">
              <BarChart3Icon size={16} />
              <span>Data Science</span>
            </TabsTrigger>
            
            <TabsTrigger value="Cyber" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-red-500 data-[state=active]:to-red-700 data-[state=active]:text-white">
              <ShieldIcon size={16} />
              <span>Cybersecurity</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <div className="bg-white p-4 rounded-lg shadow-md border">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4 py-2 border-b">
          <div className="text-sm font-medium mr-2">Legend:</div>
          
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span className="text-sm">Completed</span>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            <span className="text-sm">Unlocked</span>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gray-300"></div>
            <span className="text-sm">Locked</span>
          </div>
          
          <div className="border-l pl-4 flex flex-wrap gap-3">
            {Object.keys(domainColors).map(domain => {
              const domainInfo = getDomainInfo(domain);
              return (
                <div key={domain} className="flex items-center gap-1">
                  {getDomainInfo(domain).icon}
                  <div className={`w-16 h-1.5 rounded-full bg-gradient-to-r ${domainInfo.color}`}></div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div 
          ref={treeContainerRef}
          className="relative bg-slate-50 rounded-lg border p-4 min-h-[600px] overflow-auto"
        >
          {/* Render skill connections */}
          {renderConnections()}
          
          {/* Render skill nodes */}
          {visibleSkills.map((skill) => (
            <SkillNode
              key={skill.id}
              {...skill}
              onClick={handleSkillClick}
            />
          ))}
        </div>
      </div>
      
      {/* Skill Dialog */}
      {selectedSkill && (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getDomainInfo(selectedSkill.domain).icon}
                  <span>{selectedSkill.title}</span>
                </div>
                <Badge 
                  className={`bg-${domainColors[selectedSkill.domain as keyof typeof domainColors]}`}
                >
                  {selectedSkill.domain}
                </Badge>
              </DialogTitle>
              <DialogDescription>
                {selectedSkill.description}
              </DialogDescription>
            </DialogHeader>
            
            <div className="py-4">
              <div className="space-y-2">
                <p className="flex justify-between">
                  <span className="font-medium">Level:</span> 
                  <span className="bg-gray-100 px-2 py-1 rounded text-sm">{selectedSkill.level}</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-medium">XP:</span> 
                  <span className="bg-gray-100 px-2 py-1 rounded text-sm">{selectedSkill.xp}</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-medium">Status:</span> 
                  <span className={`px-2 py-1 rounded text-sm ${
                    selectedSkill.status === 'completed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {selectedSkill.status === 'completed' ? 'Mastered' : 'In Progress'}
                  </span>
                </p>
              </div>
              
              <div className="mt-4 bg-gray-50 p-3 rounded-md border">
                <h4 className="font-medium mb-2">Related Challenges:</h4>
                <ul className="space-y-1">
                  <li className="text-sm flex gap-2 items-start">
                    <div className="min-w-[6px] h-1.5 rounded-full bg-blue-500 mt-1.5"></div>
                    Build a simple API endpoint
                  </li>
                  <li className="text-sm flex gap-2 items-start">
                    <div className="min-w-[6px] h-1.5 rounded-full bg-blue-500 mt-1.5"></div>
                    Debug a network issue
                  </li>
                  <li className="text-sm flex gap-2 items-start">
                    <div className="min-w-[6px] h-1.5 rounded-full bg-blue-500 mt-1.5"></div>
                    Optimize database query
                  </li>
                </ul>
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Close
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">Start Challenge</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default SkillTree;
