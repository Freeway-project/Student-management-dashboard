'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  Users,
  UserPlus,
  CheckSquare,
  Plus,
  GraduationCap,
  PlusCircle
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenuItem,
  SidebarToggle,
  useSidebar
} from '@/components/ui/sidebar';

interface DashboardSidebarProps {
  allowedTabs?: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  userRole?: string;
}

const menuItems = {
  overview: { icon: LayoutDashboard, label: 'Overview' },
  departments: { icon: Building2, label: 'Departments' },
  'create-department': { icon: PlusCircle, label: 'Create Department' },
  users: { icon: Users, label: 'Users' },
  'create-user': { icon: UserPlus, label: 'Create User' },
  'all-tasks': { icon: CheckSquare, label: 'All Tasks' },
  'create-task': { icon: Plus, label: 'Create Task' },
  // Add more menu items as needed
  tasks: { icon: CheckSquare, label: 'My Tasks' },
  'assigned-tasks': { icon: CheckSquare, label: 'Assigned Tasks' },
};

export default function DashboardSidebar({
  allowedTabs = ['overview'],
  activeTab,
  onTabChange,
  userRole = 'USER'
}: DashboardSidebarProps) {
  const { isCollapsed } = useSidebar();

  // Group menu items by category
  const navigationItems = allowedTabs.filter(tab =>
    ['overview', 'departments', 'users', 'all-tasks', 'tasks', 'assigned-tasks'].includes(tab)
  );

  const actionItems = allowedTabs.filter(tab =>
    ['create-department', 'create-user', 'create-task'].includes(tab)
  );

  return (
    <Sidebar>
      <SidebarToggle />

      <SidebarHeader>
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-white flex-shrink-0" />
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-white font-semibold text-sm">School Dashboard</span>
              <span className="text-blue-100 text-xs">{userRole.replace('_', ' ')}</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navigationItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              {navigationItems.map((tab) => {
                const item = menuItems[tab as keyof typeof menuItems];
                if (!item) return null;

                const Icon = item.icon;
                return (
                  <SidebarMenuItem
                    key={tab}
                    icon={<Icon className="h-4 w-4" />}
                    isActive={activeTab === tab}
                    onClick={() => onTabChange(tab)}
                  >
                    {item.label}
                  </SidebarMenuItem>
                );
              })}
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {actionItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Actions</SidebarGroupLabel>
            <SidebarGroupContent>
              {actionItems.map((tab) => {
                const item = menuItems[tab as keyof typeof menuItems];
                if (!item) return null;

                const Icon = item.icon;
                return (
                  <SidebarMenuItem
                    key={tab}
                    icon={<Icon className="h-4 w-4" />}
                    isActive={activeTab === tab}
                    onClick={() => onTabChange(tab)}
                  >
                    {item.label}
                  </SidebarMenuItem>
                );
              })}
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter>
        {!isCollapsed && (
          <div className="text-xs text-gray-500 text-center">
            School Management System
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
