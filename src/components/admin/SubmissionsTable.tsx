import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSubmissions, type Submission } from '@/services/api';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { useChallenges, useSubmissionMutations } from '@/services/api';
import { mockChallenges } from '@/data/challengesData';

const SubmissionsTable: React.FC = () => {
  const { data: submissions = [] } = useSubmissions([]);
  const { data: challenges = [] } = useChallenges(mockChallenges);
  const { setStatus } = useSubmissionMutations();
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'success' | 'failed'>('all');
  const [domainFilter, setDomainFilter] = useState<'all' | 'SE' | 'CS' | 'AI' | 'DS' | 'Cyber'>('all');
  const [selected, setSelected] = useState<Submission | null>(null);
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [grading, setGrading] = useState<'success' | 'failed'>('success');
  const { toast } = useToast();

  const filtered = useMemo(() => submissions.filter(s => {
    const statusOk = statusFilter === 'all' || s.status === statusFilter;
    const domainOk = domainFilter === 'all' || s.domain === domainFilter;
    return statusOk && domainOk;
  }), [submissions, statusFilter, domainFilter]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submissions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-4">
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as any)}>
            <SelectTrigger className="w-[160px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="success">Success</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={domainFilter} onValueChange={(v) => setDomainFilter(v as any)}>
            <SelectTrigger className="w-[180px]"><SelectValue placeholder="Domain" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Domains</SelectItem>
              <SelectItem value="SE">Software Engineering</SelectItem>
              <SelectItem value="CS">Computer Science</SelectItem>
              <SelectItem value="AI">AI</SelectItem>
              <SelectItem value="DS">Data Science</SelectItem>
              <SelectItem value="Cyber">Cybersecurity</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Challenge</TableHead>
              <TableHead>Domain</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground">No submissions</TableCell>
              </TableRow>
            ) : (
              filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.challengeTitle}</TableCell>
                  <TableCell>{s.domain}</TableCell>
                  <TableCell>{s.userName} ({s.userEmail})</TableCell>
                  <TableCell>{s.status}</TableCell>
                  <TableCell>{new Date(s.createdAt).toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" onClick={() => { setSelected(s); setOpen(true); }}>
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {selected && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-[800px]">
              <DialogHeader>
                <DialogTitle>Submission Details</DialogTitle>
                <DialogDescription>
                  Review the code submitted for "{selected.challengeTitle}" by {selected.userName}.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label>Challenge</Label>
                    <div className="mt-1">{selected.challengeTitle}</div>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <div className={`mt-1 capitalize ${selected.status === 'success' ? 'text-green-600' : selected.status === 'failed' ? 'text-red-600' : 'text-yellow-600'}`}>{selected.status}</div>
                  </div>
                  <div>
                    <Label>User</Label>
                    <div className="mt-1">{selected.userName} ({selected.userEmail})</div>
                  </div>
                  <div>
                    <Label>Submitted</Label>
                    <div className="mt-1">{new Date(selected.createdAt).toLocaleString()}</div>
                  </div>
                  {selected.resultMessage && (
                    <div className="md:col-span-2">
                      <Label>Result</Label>
                      <div className="mt-1 text-muted-foreground">{selected.resultMessage}</div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Submitted Code</Label>
                  <ScrollArea className="h-64 border rounded-md">
                    <pre className="p-3 text-sm whitespace-pre-wrap font-mono">{selected.code}</pre>
                  </ScrollArea>
                  <div className="flex justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(selected.code);
                          toast({ title: 'Copied', description: 'Submission code copied to clipboard.' });
                        } catch (err) {
                          toast({ title: 'Copy failed', description: String(err) });
                        }
                      }}
                    >
                      Copy Code
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Grading</Label>
                  <div className="flex gap-2">
                    <Select value={grading} onValueChange={(v) => setGrading(v as any)}>
                      <SelectTrigger className="w-[180px]"><SelectValue placeholder="Grade" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="success">Approve</SelectItem>
                        <SelectItem value="failed">Reject</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="text-sm text-muted-foreground self-center">
                      {(() => {
                        const ch = challenges.find((c) => c.id === selected.challengeId || c.title === selected.challengeTitle);
                        const xp = ch?.xpReward ?? 0;
                        return grading === 'success' ? `XP to award (first success only): ${xp}` : 'No XP on rejection';
                      })()}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Feedback to student</Label>
                  <Textarea
                    placeholder="Explain your grading decision, provide tips, and next steps."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setOpen(false)}
                    >
                      Close
                    </Button>
                    <Button
                      onClick={async () => {
                        try {
                          await setStatus.mutateAsync({ id: selected.id, status: grading, message: feedback || undefined, current: submissions });
                          toast({ title: grading === 'success' ? 'Submission approved' : 'Submission rejected', description: grading === 'success' ? 'XP will be reflected in the student dashboard.' : 'Student will be notified with your feedback.' });
                          setOpen(false);
                          setFeedback('');
                          setGrading('success');
                        } catch (err) {
                          toast({ title: 'Update failed', description: String(err) });
                        }
                      }}
                    >
                      Save Grade
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </CardContent>
    </Card>
  );
};

export default SubmissionsTable;