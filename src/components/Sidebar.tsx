import React from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  BookOpen, 
  LayoutDashboard, 
  Gift, 
  Mail, 
  Settings,
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  onLogout: () => void;
  onSettingsOpen?: () => void;
  onContactOpen?: () => void;
  onFreeResourcesOpen?: () => void;
  onDashboardOpen?: () => void;
  currentPage?: string;
}

export default function Sidebar({ 
  onLogout, 
  onSettingsOpen, 
  onContactOpen,
  onFreeResourcesOpen,
  onDashboardOpen,
  currentPage = 'dashboard' 
}: SidebarProps) {
  const menuItems = [
    { 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      active: currentPage === 'dashboard', 
      onClick: onDashboardOpen 
    },
    { 
      icon: Gift, 
      label: 'Free Resources', 
      active: currentPage === 'free-resources', 
      onClick: onFreeResourcesOpen 
    },
    { 
      icon: Mail, 
      label: 'Contact Us', 
      active: currentPage === 'contact', 
      onClick: onContactOpen 
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      active: currentPage === 'settings', 
      onClick: onSettingsOpen 
    }
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border shadow-lg transition-colors duration-300">
      <div className="p-6">
        {/* Logo */}
        <div className="flex items-center space-x-2 mb-8">
          <BookOpen className="h-8 w-8 text-sidebar-primary transition-colors duration-300" />
          <h2 className="text-xl font-bold text-sidebar-foreground">CookYourBoards</h2>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Button
              key={item.label}
              variant={item.active ? "default" : "ghost"}
              className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200"
              size="sm"
              onClick={item.onClick}
            >
              <item.icon className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          ))}
        </nav>

        <Separator className="my-6 bg-sidebar-border" />

        {/* User Section */}
        <div className="space-y-4">
          <div className="p-4 bg-sidebar-accent rounded-lg border border-sidebar-border/60 transition-colors duration-300">
            <p className="text-sm font-medium text-sidebar-accent-foreground">Welcome back!</p>
            <p className="text-xs text-sidebar-accent-foreground/70">Ready to learn today?</p>
          </div>

          <Button
            variant="outline"
            className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-all duration-200"
            onClick={onLogout}
            size="sm"
          >
            <LogOut className="h-4 w-4 mr-3" />
            Logout
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/50 text-center">
          © 2025 CookYourBoards
        </p>
      </div>
    </div>
  );
}