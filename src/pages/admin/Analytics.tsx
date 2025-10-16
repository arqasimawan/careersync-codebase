
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import AnalyticsDashboard from '@/components/admin/AnalyticsDashboard';

const AnalyticsPage: React.FC = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-2">Platform Analytics</h1>
      <p className="text-muted-foreground mb-6">
        Track student progress, engagement, and platform performance.
      </p>
      
      <AnalyticsDashboard />
    </DashboardLayout>
  );
};

export default AnalyticsPage;
