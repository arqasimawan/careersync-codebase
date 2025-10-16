
import React, { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ChallengeCard, { ChallengeProps } from './ChallengeCard';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Plus, Search, Filter } from 'lucide-react';
import { mockChallenges } from '@/data/challengesData';
import { useChallenges, useSubmissions, useSubmissionMutations, type Submission } from '@/services/api';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

const ChallengesList: React.FC<{ isAdmin?: boolean }> = ({ isAdmin = false }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [selectedChallenge, setSelectedChallenge] = useState<ChallengeProps | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [codeSubmission, setCodeSubmission] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedWarningOpen, setCompletedWarningOpen] = useState(false);

  const { user } = useAuth();
  const { toast } = useToast();

  // Load persisted or fallback challenges
  const { data: challenges = [] } = useChallenges(mockChallenges);
  const { data: submissions = [] } = useSubmissions([]);
  const { add } = useSubmissionMutations();

  // Current user's submissions only
  const mySubs = useMemo(() => {
    if (!user) return submissions;
    return submissions.filter((s) => s.userEmail === user.email);
  }, [submissions, user]);

  const startedIds = useMemo(() => new Set(mySubs.map((s) => s.challengeId)), [mySubs]);
  const completedIds = useMemo(() => new Set(mySubs.filter((s) => s.status === 'success').map((s) => s.challengeId)), [mySubs]);
  const pendingIds = useMemo(() => new Set(mySubs.filter((s) => s.status === 'pending').map((s) => s.challengeId)), [mySubs]);
  const feedbackByChallengeId = useMemo(() => {
    const map = new Map<string, string>();
    mySubs
      .filter((s) => s.status === 'success')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .forEach((s) => {
        if (s.resultMessage && !map.has(s.challengeId)) {
          map.set(s.challengeId, s.resultMessage);
        }
      });
    return map;
  }, [mySubs]);

  // Filter challenges based on search and filters
  const filteredChallenges = useMemo(() => challenges.filter(challenge => {
    const matchesSearch = 
      challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDomain = domainFilter === 'all' || challenge.domain === domainFilter;
    const matchesDifficulty = difficultyFilter === 'all' || challenge.difficulty === difficultyFilter;
    
    return matchesSearch && matchesDomain && matchesDifficulty;
  }), [challenges, searchQuery, domainFilter, difficultyFilter]);

  // Handle challenge start
  const handleStartChallenge = (id: string) => {
    const challenge = challenges.find(c => c.id === id);
    if (challenge) {
      if (pendingIds.has(id)) {
        toast({ title: 'Pending approval', description: 'You already submitted this challenge. Please wait for review before resubmitting.' });
        return;
      }
      setSelectedChallenge(challenge);
      // If already completed, warn that XP won't be awarded again
      if (completedIds.has(id)) {
        setCompletedWarningOpen(true);
      } else {
        setDialogOpen(true);
      }
    }
  };

  // Handle challenge submission
  const handleSubmitChallenge = async () => {
    if (!selectedChallenge) return;
    if (!user) {
      toast({ title: 'Not logged in', description: 'Please login to submit.' });
      return;
    }
    if (!codeSubmission.trim()) {
      toast({ title: 'Code required', description: 'Please paste your solution before submitting.' });
      return;
    }

    setIsSubmitting(true);
    toast({ title: 'Submitting...', description: 'Your solution was received and awaits review.' });

    const submission: Submission = {
      id: `sub-${Date.now()}`,
      challengeId: selectedChallenge.id,
      challengeTitle: selectedChallenge.title,
      domain: selectedChallenge.domain,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      code: codeSubmission,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };

    try {
      await add.mutateAsync({ sub: submission, current: submissions });
      toast({ title: 'Submission pending review', description: 'It will auto-approve after the review period.' });
    } catch (err) {
      const msg = (err as any)?.message ?? String(err);
      toast({ title: 'Submission error', description: msg });
    } finally {
      setIsSubmitting(false);
      setDialogOpen(false);
      setCodeSubmission('');
      setSelectedChallenge(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search challenges..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <Select
            value={domainFilter}
            onValueChange={setDomainFilter}
          >
            <SelectTrigger className="w-[160px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Domain" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Domains</SelectItem>
              <SelectItem value="SE">Software Engineering</SelectItem>
              <SelectItem value="CS">Computer Science</SelectItem>
              <SelectItem value="AI">AI</SelectItem>
              <SelectItem value="DS">Data Science</SelectItem>
              <SelectItem value="Cyber">Cybersecurity</SelectItem>
            </SelectContent>
          </Select>
          
          <Select
            value={difficultyFilter}
            onValueChange={setDifficultyFilter}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Difficulties</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
          
          {isAdmin && (
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Challenge
            </Button>
          )}
        </div>
      </div>
      
      {filteredChallenges.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No challenges found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredChallenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              {...challenge}
              completionPercentage={completedIds.has(challenge.id) ? 100 : (startedIds.has(challenge.id) ? 25 : 0)}
              isPending={pendingIds.has(challenge.id)}
              feedback={feedbackByChallengeId.get(challenge.id)}
              onStart={handleStartChallenge}
            />
          ))}
        </div>
      )}
      
      {/* Challenge Dialog */}
      {selectedChallenge && (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{selectedChallenge.title}</DialogTitle>
              <DialogDescription>
                {selectedChallenge.description}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-1">
                <Label htmlFor="code-submission">Your Solution</Label>
                <Textarea
                  id="code-submission"
                  className="font-mono h-48"
                  placeholder="// Write your code here..."
                  value={codeSubmission}
                  onChange={(e) => setCodeSubmission(e.target.value)}
                />
              </div>
              
              <div className="text-sm text-muted-foreground">
                <p>Submit your solution for this challenge. It remains pending until the review period ends or an admin approves it.</p>
                <p className="mt-1">Reward: {selectedChallenge.xpReward} XP upon successful completion.</p>
                {completedIds.has(selectedChallenge.id) && (
                  <div className="mt-2 text-xs bg-amber-50 p-2 rounded border border-amber-200 text-amber-800">
                    Note: You have already completed this challenge. Re-attempts do not grant additional XP.
                  </div>
                )}
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitChallenge} disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Solution'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Completed Challenge Warning */}
      {selectedChallenge && (
        <AlertDialog open={completedWarningOpen} onOpenChange={setCompletedWarningOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Challenge already completed</AlertDialogTitle>
              <AlertDialogDescription>
                Re-attempts are welcome for practice, but you won’t earn XP again for this challenge.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setCompletedWarningOpen(false)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => { setCompletedWarningOpen(false); setDialogOpen(true); }}>
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
};

export default ChallengesList;
