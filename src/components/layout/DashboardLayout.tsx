
import React from 'react';
import MainNav from './MainNav';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'react-router-dom';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  
  const userType = user?.role || 'student';
  
  // Determine page type from current path
  const getPageColor = () => {
    const path = location.pathname;
    
    if (path.includes('/dashboard')) {
      return 'border-blue-500 bg-blue-50/50';
    } else if (path.includes('/skills')) {
      return 'border-green-500 bg-green-50/50';
    } else if (path.includes('/insights')) {
      return 'border-amber-500 bg-amber-50/50';
    } else if (path.includes('/achievements')) {
      return 'border-purple-500 bg-purple-50/50';
    } else if (path.includes('/courses')) {
      return 'border-indigo-500 bg-indigo-50/50';
    } else if (path.includes('/profile')) {
      return 'border-cyan-500 bg-cyan-50/50';
    } else if (path.includes('/challenges')) {
      return 'border-orange-500 bg-orange-50/50';
    } else if (path.includes('/users')) {
      return 'border-cyan-500 bg-cyan-50/50';
    } else {
      return 'border-gray-300';
    }
  };

  // Get page title based on the path
  const getPageTitle = () => {
    const path = location.pathname;
    
    if (path.includes('/dashboard')) {
      return 'Dashboard';
    } else if (path.includes('/skills')) {
      return 'Skills';
    } else if (path.includes('/insights')) {
      return 'Insights';
    } else if (path.includes('/achievements')) {
      return 'Achievements';
    } else if (path.includes('/courses')) {
      return 'Courses';
    } else if (path.includes('/profile')) {
      return 'Profile';
    } else if (path.includes('/challenges')) {
      return 'Challenges';
    } else if (path.includes('/analytics')) {
      return 'Analytics';
    } else if (path.includes('/settings')) {
      return 'Settings';
    } else if (path.includes('/users')) {
      return 'Users';
    } else {
      return '';
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <MainNav />
      <div className={`border-t-4 ${getPageColor()}`}></div>
      <div className="flex-1 container mx-auto py-6 px-4">
        <div className="grid gap-6">
          {children}
        </div>
      </div>
      <footer className="py-4 border-t">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} CareerSync. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DashboardLayout;
