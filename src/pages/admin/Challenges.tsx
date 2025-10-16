
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ManageChallenges from '@/components/admin/ManageChallenges';

const ChallengesPage: React.FC = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-2">Challenge Management</h1>
      <p className="text-muted-foreground mb-6">
        Create, edit, and manage challenges for students to complete.
      </p>
      
      <ManageChallenges />
    </DashboardLayout>
  );
};

export default ChallengesPage;
