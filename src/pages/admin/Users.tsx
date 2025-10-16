import React, { useMemo, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { SUPABASE_ENABLED } from '@/services/supabaseClient';
import { useChallenges, useSubmissions } from '@/services/api';
import { mockChallenges } from '@/data/challengesData';
import { filterByUser, computeTotals, computeStreak } from '@/lib/stats';

type ListedUser = {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  createdAt?: string;
};

const USERS_KEY = 'careersync_users';

function loadUsers(): ListedUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    // Normalize shape from AuthContext local registry
    return arr.map((u: any) => ({
      id: typeof u.id === 'string' ? u.id : Math.random().toString(36).slice(2),
      name: u.name ?? 'User',
      email: u.email ?? '',
      role: (u.role === 'admin' ? 'admin' : 'student') as 'student' | 'admin',
      createdAt: u.createdAt ?? undefined,
    }));
  } catch (_) {
    return [];
  }
}

const UsersPage: React.FC = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ListedUser | null>(null);
  const [open, setOpen] = useState(false);
  const { data: challenges = [] } = useChallenges(mockChallenges);
  const { data: submissions = [] } = useSubmissions([]);

  const localUsers = loadUsers();
  const merged = useMemo(() => {
    // Start with locally registered users
    const base = [...localUsers];
    // Ensure current admin is visible even if not in registry
    if (user && user.role === 'admin' && !base.some(u => u.email === user.email)) {
      base.unshift({ id: user.id, name: user.name, email: user.email, role: 'admin' });
    }
    // Merge in any users inferred from submissions (students who have activity)
    const byEmail = new Map<string, ListedUser>();
    base.forEach((u) => byEmail.set(u.email, u));
    submissions.forEach((s) => {
      const email = (s.userEmail || '').trim();
      if (!email) return;
      if (!byEmail.has(email)) {
        const name = (s.userName && s.userName.trim()) || email.split('@')[0] || 'Student';
        byEmail.set(email, {
          id: s.userId || Math.random().toString(36).slice(2),
          name,
          email,
          role: 'student',
          createdAt: s.createdAt,
        });
      } else {
        const existing = byEmail.get(email)!;
        if (!existing.createdAt) existing.createdAt = s.createdAt;
      }
    });
    let list = Array.from(byEmail.values());
    // Filter by search
    const q = search.trim().toLowerCase();
    if (q) list = list.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    return list;
  }, [localUsers, user, submissions, search]);

  const statsByEmail = useMemo(() => {
    const map = new Map<string, { level: number; xp: number; completed: number; streak: number }>();
    merged.forEach((u) => {
      const mine = filterByUser(submissions, u.email);
      const totals = computeTotals(challenges, mine);
      const streak = computeStreak(mine);
      map.set(u.email, {
        level: totals.level,
        xp: totals.totalXP,
        completed: totals.completedChallengeIds.length,
        streak: streak.current,
      });
    });
    return map;
  }, [merged, submissions, challenges]);

  const admins = useMemo(() => merged.filter(u => u.role === 'admin'), [merged]);
  const students = useMemo(() => merged.filter(u => u.role === 'student'), [merged]);

  return (
    <DashboardLayout>
      <Card>
        <CardHeader>
          <CardTitle>User Accounts</CardTitle>
          {SUPABASE_ENABLED && (
            <p className="text-sm text-muted-foreground">
              Showing locally registered users. For full Supabase user listing, seed a public profiles table or use a service role backend.
            </p>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 mb-4">
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email" />
          </div>

          {/* Admins table */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Admin Users</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Completed</TableHead>
                  <TableHead>XP</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {admins.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground">No admin users found</TableCell>
                  </TableRow>
                ) : (
                  admins.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell className="font-medium">{u.name}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell className="text-purple-700">{u.role}</TableCell>
                      <TableCell>{statsByEmail.get(u.email)?.completed ?? 0}</TableCell>
                      <TableCell>{statsByEmail.get(u.email)?.xp ?? 0}</TableCell>
                      <TableCell>{statsByEmail.get(u.email)?.level ?? 1}</TableCell>
                      <TableCell className="text-right">
                        <button className="text-primary hover:underline" onClick={() => { setSelected(u); setOpen(true); }}>View</button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Students table */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Student Users</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Completed</TableHead>
                  <TableHead>XP</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground">No student users found</TableCell>
                  </TableRow>
                ) : (
                  students.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell className="font-medium">{u.name}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell className="text-blue-700">{u.role}</TableCell>
                      <TableCell>{statsByEmail.get(u.email)?.completed ?? 0}</TableCell>
                      <TableCell>{statsByEmail.get(u.email)?.xp ?? 0}</TableCell>
                      <TableCell>{statsByEmail.get(u.email)?.level ?? 1}</TableCell>
                      <TableCell className="text-right">
                        <button className="text-primary hover:underline" onClick={() => { setSelected(u); setOpen(true); }}>View</button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {selected && (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>User Details</DialogTitle>
                  <DialogDescription>Account information for {selected.name}</DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Name</div>
                    <div className="mt-1">{selected.name}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Email</div>
                    <div className="mt-1">{selected.email}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Role</div>
                    <div className="mt-1 capitalize">{selected.role}</div>
                  </div>
                  {selected.createdAt && (
                    <div>
                      <div className="text-muted-foreground">Created</div>
                      <div className="mt-1">{new Date(selected.createdAt).toLocaleString()}</div>
                    </div>
                  )}
                  {/* Progress metrics */}
                  <div>
                    <div className="text-muted-foreground">Completed Challenges</div>
                    <div className="mt-1">{statsByEmail.get(selected.email)?.completed ?? 0}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Total XP</div>
                    <div className="mt-1">{statsByEmail.get(selected.email)?.xp ?? 0}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Level</div>
                    <div className="mt-1">{statsByEmail.get(selected.email)?.level ?? 1}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Current Streak</div>
                    <div className="mt-1">{statsByEmail.get(selected.email)?.streak ?? 0} days</div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default UsersPage;