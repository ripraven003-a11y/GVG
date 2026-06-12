import React from 'react';
import { Outlet, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, LayoutDashboard, Users, UserSquare2, BookOpen, Calendar, GraduationCap, Building2, Bell } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/button';

export default function DashboardLayout() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavigation = () => {
    const common = [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { name: 'Notice Board', href: '/dashboard/notices', icon: Bell }
    ];
    
    switch (user.role) {
      case 'superadmin':
        return [
          ...common,
          { name: 'Departments', href: '/dashboard/departments', icon: Building2 },
          { name: 'Faculty', href: '/dashboard/faculty', icon: UserSquare2 },
          { name: 'Students', href: '/dashboard/students', icon: Users },
          { name: 'Courses', href: '/dashboard/courses', icon: BookOpen },
        ];
      case 'faculty':
      case 'hod':
        return [
          ...common,
          { name: 'My Classes', href: '/dashboard/classes', icon: Users },
          { name: 'Attendance', href: '/dashboard/attendance', icon: Calendar },
          { name: 'Marks', href: '/dashboard/marks', icon: GraduationCap },
        ];
      case 'student':
        return [
          ...common,
          { name: 'My Profile', href: '/dashboard/profile', icon: UserSquare2 },
          { name: 'Attendance', href: '/dashboard/attendance', icon: Calendar },
          { name: 'Academics', href: '/dashboard/academics', icon: GraduationCap },
        ];
      default:
        return common;
    }
  };

  const navigation = getNavigation();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-card border-r border-border flex-shrink-0 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg tracking-tight">GVG ERP</span>
          </div>
        </div>
        
        <div className="p-4 flex-1">
          <div className="space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.href)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-primary/10 text-primary" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate capitalize">{user.role}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full justify-start text-muted-foreground" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Log out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="h-16 border-b border-border bg-card flex items-center px-6 md:px-8">
          <h2 className="text-lg font-semibold capitalize">
            {location.pathname.split('/').pop() || 'Dashboard'}
          </h2>
        </header>
        <div className="p-6 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
