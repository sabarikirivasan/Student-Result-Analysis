import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/contexts/AuthContext';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  BarChart3,
  AlertTriangle,
  Briefcase,
  Users,
  GraduationCap,
  LogOut,
  BookOpen,
  UserPlus,
} from 'lucide-react';

const studentNavItems = [
  { title: 'Dashboard', url: '/student', icon: LayoutDashboard },
  { title: 'Result Analysis', url: '/student/results', icon: BarChart3 },
  { title: 'Arrear History', url: '/student/arrears', icon: AlertTriangle },
  { title: 'Career Recommendations', url: '/student/career', icon: Briefcase },
];

const facultyNavItems = [
  { title: 'Dashboard', url: '/faculty', icon: LayoutDashboard },
  { title: 'Manage Results', url: '/faculty/results', icon: BookOpen },
  { title: 'Students', url: '/faculty/students', icon: Users },
];

const adminNavItems = [
  { title: 'Dashboard', url: '/admin', icon: LayoutDashboard },
  { title: 'Students', url: '/admin/students', icon: GraduationCap },
  { title: 'Faculty', url: '/admin/faculty', icon: Users },
  { title: 'Analytics', url: '/admin/analytics', icon: BarChart3 },
];

export function AppSidebar() {
  const { userRole, logout, studentProfile, facultyProfile } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  const getNavItems = () => {
    switch (userRole) {
      case 'student':
        return studentNavItems;
      case 'faculty':
        return facultyNavItems;
      case 'admin':
        return adminNavItems;
      default:
        return [];
    }
  };

  const getUserName = () => {
    if (userRole === 'student' && studentProfile) return studentProfile.name;
    if (userRole === 'faculty' && facultyProfile) return facultyProfile.name;
    if (userRole === 'admin') return 'Administrator';
    return 'User';
  };

  const navItems = getNavItems();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="Lovable Logo" className="h-10 w-10" />
          {!collapsed && (
            <div className="flex flex-col justify-center">
              <span className="text-sm font-bold leading-tight">Student Result<br />Analysis</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <NavLink
                      to={item.url}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                      activeClassName="bg-accent text-accent-foreground font-medium"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        {!collapsed && (
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              {getUserName().charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{getUserName()}</span>
              <span className="text-xs capitalize text-muted-foreground">{userRole}</span>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
