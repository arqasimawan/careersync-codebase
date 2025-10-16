
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { BarChart2, BookOpen, Award, Lightbulb, Home, LogOut, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export function MainNav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const studentNavItems: NavItem[] = [
    {
      label: 'Dashboard',
      href: '/student/dashboard',
      icon: <Home className="mr-2 h-4 w-4" />
    },
    {
      label: 'Skills',
      href: '/student/skills',
      icon: <BookOpen className="mr-2 h-4 w-4" />
    },
    {
      label: 'Insights',
      href: '/student/insights',
      icon: <Lightbulb className="mr-2 h-4 w-4" />
    },
    {
      label: 'Achievements',
      href: '/student/achievements',
      icon: <Award className="mr-2 h-4 w-4" />
    }
  ];
  
  const adminNavItems: NavItem[] = [
    {
      label: 'Dashboard',
      href: '/admin/dashboard',
      icon: <Home className="mr-2 h-4 w-4" />
    },
    {
      label: 'Users',
      href: '/admin/users',
      icon: <Home className="mr-2 h-4 w-4" />
    },
    {
      label: 'Challenges',
      href: '/admin/challenges',
      icon: <BookOpen className="mr-2 h-4 w-4" />
    },
    {
      label: 'Analytics',
      href: '/admin/analytics',
      icon: <BarChart2 className="mr-2 h-4 w-4" />
    },
    {
      label: 'Settings',
      href: '/admin/settings',
      icon: <Settings className="mr-2 h-4 w-4" />
    }
  ];
  
  const navItems = user?.role === 'admin' ? adminNavItems : studentNavItems;
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const userInitials = user?.name
    ? user.name.split(' ').map(name => name[0]).join('')
    : 'U';

  return (
    <div className="border-b">
      <div className="flex h-16 items-center px-4 container mx-auto">
        <div className="flex items-center mr-8">
          <img 
            src="/placeholder.svg" 
            alt="CareerSync" 
            className="h-8 w-8 mr-2" 
          />
          <span className="font-bold text-xl">CareerSync</span>
        </div>
        
        <nav className="flex items-center space-x-4 lg:space-x-6 mx-6 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center text-sm font-medium transition-colors hover:text-primary",
                isActive(item.href)
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>
        
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{userInitials}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => navigate('/login')}>
              Log in
            </Button>
            <Button onClick={() => navigate('/register')}>Sign up</Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MainNav;
