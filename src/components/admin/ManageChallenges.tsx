
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockChallenges } from '@/data/challengesData';
import { domainSkills } from '@/data/skillsData';
import { Edit, Trash2, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useChallenges, useChallengeMutations } from '@/services/api';

const ManageChallenges: React.FC = () => {
  const { toast } = useToast();
  const { data: challenges = [] } = useChallenges(mockChallenges);
  const { create, update, remove } = useChallengeMutations();
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [domain, setDomain] = useState('');
  const [skillId, setSkillId] = useState('');
  const [xpReward, setXpReward] = useState(100);
  const [timeEstimate, setTimeEstimate] = useState('');
  const [editing, setEditing] = useState<string | null>(null);
  
  // Flatten all skills from all domains
  const allSkills = Object.values(domainSkills).flat();
  
  // Filter skills based on selected domain
  const filteredSkills = domain
    ? allSkills.filter(skill => skill.domain === domain)
    : [];
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedSkill = allSkills.find(skill => skill.id === skillId);
    if (!selectedSkill) return;
    
    const newChallenge = {
      id: editing || `challenge-${Date.now()}`,
      title,
      description,
      difficulty,
      skillId,
      skillName: selectedSkill.title,
      domain,
      xpReward,
      timeEstimate,
      onStart: () => {}
    };
    
    try {
      if (editing) {
        await update.mutateAsync({ id: editing, data: newChallenge, current: challenges });
        toast({
          title: "Challenge updated",
          description: `Challenge "${title}" has been updated successfully.`,
        });
      } else {
        await create.mutateAsync({ data: newChallenge, current: challenges });
        toast({
          title: "Challenge created",
          description: `Challenge "${title}" has been created successfully.`,
        });
      }
    } catch (err) {
      toast({ title: "Operation failed", description: String(err) });
    }
    
    // Reset form
    resetForm();
  };
  
  // Handle editing a challenge
  const handleEdit = (id: string) => {
    const challenge = challenges.find(c => c.id === id);
    if (!challenge) return;
    
    setTitle(challenge.title);
    setDescription(challenge.description);
    setDifficulty(challenge.difficulty);
    setDomain(challenge.domain);
    setSkillId(challenge.skillId);
    setXpReward(challenge.xpReward);
    setTimeEstimate(challenge.timeEstimate);
    setEditing(id);
  };
  
  // Handle deleting a challenge
  const handleDelete = async (id: string) => {
    try {
      await remove.mutateAsync({ id, current: challenges });
      toast({
        title: "Challenge deleted",
        description: "The challenge has been deleted successfully.",
      });
    } catch (err) {
      toast({ title: "Delete failed", description: String(err) });
    }
  };
  
  // Reset form
  const resetForm = () => {
    setTitle('');
    setDescription('');
    setDifficulty('medium');
    setDomain('');
    setSkillId('');
    setXpReward(100);
    setTimeEstimate('');
    setEditing(null);
  };
  
  return (
    <Tabs defaultValue="list" className="space-y-4">
      <TabsList>
        <TabsTrigger value="list">Challenge List</TabsTrigger>
        <TabsTrigger value="create">{editing ? 'Edit Challenge' : 'Create Challenge'}</TabsTrigger>
      </TabsList>
      
      <TabsContent value="list">
        <Card>
          <CardHeader>
            <CardTitle>All Challenges</CardTitle>
            <CardDescription>Manage existing challenges or create new ones.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead>Domain</TableHead>
                  <TableHead>XP Reward</TableHead>
                  <TableHead>Time Estimate</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {challenges.map((challenge) => (
                  <TableRow key={challenge.id}>
                    <TableCell className="font-medium">{challenge.title}</TableCell>
                    <TableCell>
                      <span className={`text-xs rounded px-2 py-1 font-medium 
                        ${challenge.difficulty === 'easy' ? 'bg-green-100 text-green-800' : 
                          challenge.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-red-100 text-red-800'}
                      `}>
                        {challenge.difficulty.charAt(0).toUpperCase() + challenge.difficulty.slice(1)}
                      </span>
                    </TableCell>
                    <TableCell>{challenge.domain}</TableCell>
                    <TableCell>{challenge.xpReward} XP</TableCell>
                    <TableCell>{challenge.timeEstimate}</TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleEdit(challenge.id)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(challenge.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <Button onClick={() => resetForm()}>
              <Plus className="h-4 w-4 mr-2" />
              Create New Challenge
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>
      
      <TabsContent value="create">
        <Card>
          <CardHeader>
            <CardTitle>{editing ? 'Edit Challenge' : 'Create a New Challenge'}</CardTitle>
            <CardDescription>
              {editing 
                ? 'Update the details of an existing challenge' 
                : 'Add a new challenge to the platform'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form id="challenge-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Challenge Title</Label>
                <Input 
                  id="title" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  required 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  required 
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <Select 
                    value={difficulty} 
                    onValueChange={(value) => setDifficulty(value as 'easy' | 'medium' | 'hard')}
                  >
                    <SelectTrigger id="difficulty">
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="domain">Domain</Label>
                  <Select 
                    value={domain} 
                    onValueChange={setDomain}
                  >
                    <SelectTrigger id="domain">
                      <SelectValue placeholder="Select domain" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SE">Software Engineering</SelectItem>
                      <SelectItem value="CS">Computer Science</SelectItem>
                      <SelectItem value="AI">AI</SelectItem>
                      <SelectItem value="DS">Data Science</SelectItem>
                      <SelectItem value="Cyber">Cybersecurity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="skill">Related Skill</Label>
                  <Select 
                    value={skillId} 
                    onValueChange={setSkillId}
                    disabled={!domain}
                  >
                    <SelectTrigger id="skill">
                      <SelectValue placeholder={domain ? "Select skill" : "Select domain first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredSkills.map((skill) => (
                        <SelectItem key={skill.id} value={skill.id}>
                          {skill.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="xp">XP Reward</Label>
                  <Input 
                    id="xp" 
                    type="number" 
                    min="50" 
                    max="500" 
                    value={xpReward} 
                    onChange={(e) => setXpReward(parseInt(e.target.value))} 
                    required 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="time">Time Estimate</Label>
                  <Input 
                    id="time" 
                    value={timeEstimate} 
                    onChange={(e) => setTimeEstimate(e.target.value)} 
                    placeholder="e.g. 2-3 hours" 
                    required 
                  />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button 
              variant="outline" 
              onClick={resetForm}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              form="challenge-form"
            >
              {editing ? 'Update Challenge' : 'Create Challenge'}
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
};

export default ManageChallenges;
