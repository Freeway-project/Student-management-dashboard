'use client';

import React, { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronLeft, Menu } from 'lucide-react';
import { Button } from './button';

interface SidebarContextType {
  isCollapsed: boolean;
  toggleCollapse: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}

interface SidebarProviderProps {
  children: React.ReactNode;
  defaultCollapsed?: boolean;
}

export function SidebarProvider({ children, defaultCollapsed = false }: SidebarProviderProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  return (
    <SidebarContext.Provider value={{ isCollapsed, toggleCollapse }}>
      {children}
    </SidebarContext.Provider>
  );
}

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Sidebar({ children, className, ...props }: SidebarProps) {
  const { isCollapsed } = useSidebar();

  return (
    <aside
      className={cn(
        'relative flex flex-col h-screen border-r bg-white transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64',
        className
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

interface SidebarHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SidebarHeader({ children, className, ...props }: SidebarHeaderProps) {
  return (
    <div
      className={cn('flex items-center gap-2 px-4 py-4 border-b bg-blue-600', className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface SidebarContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SidebarContent({ children, className, ...props }: SidebarContentProps) {
  return (
    <div
      className={cn('flex-1 overflow-y-auto py-4', className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface SidebarFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SidebarFooter({ children, className, ...props }: SidebarFooterProps) {
  return (
    <div
      className={cn('mt-auto border-t p-4', className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface SidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SidebarGroup({ children, className, ...props }: SidebarGroupProps) {
  return (
    <div className={cn('px-3 py-2', className)} {...props}>
      {children}
    </div>
  );
}

interface SidebarGroupLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SidebarGroupLabel({ children, className, ...props }: SidebarGroupLabelProps) {
  const { isCollapsed } = useSidebar();

  if (isCollapsed) return null;

  return (
    <div
      className={cn(
        'px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface SidebarGroupContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SidebarGroupContent({ children, className, ...props }: SidebarGroupContentProps) {
  return (
    <div className={cn('space-y-1', className)} {...props}>
      {children}
    </div>
  );
}

interface SidebarMenuItemProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export function SidebarMenuItem({
  icon,
  children,
  isActive,
  onClick,
  className
}: SidebarMenuItemProps) {
  const { isCollapsed } = useSidebar();

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
        'hover:bg-blue-50 hover:text-blue-700',
        isActive
          ? 'bg-blue-100 text-blue-700 shadow-sm'
          : 'text-gray-700',
        isCollapsed && 'justify-center px-2',
        className
      )}
    >
      {icon && (
        <span className={cn('flex-shrink-0', isActive ? 'text-blue-600' : 'text-gray-500')}>
          {icon}
        </span>
      )}
      {!isCollapsed && <span className="flex-1 text-left">{children}</span>}
    </button>
  );
}

export function SidebarToggle() {
  const { isCollapsed, toggleCollapse } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleCollapse}
      className={cn(
        'absolute -right-3 top-20 z-50 h-6 w-6 rounded-full border bg-white shadow-md hover:bg-gray-50',
        'transition-transform duration-300'
      )}
    >
      {isCollapsed ? (
        <Menu className="h-3 w-3 text-gray-600" />
      ) : (
        <ChevronLeft className="h-3 w-3 text-gray-600" />
      )}
    </Button>
  );
}

interface SidebarTriggerProps {
  className?: string;
}

export function SidebarTrigger({ className }: SidebarTriggerProps) {
  const { toggleCollapse } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleCollapse}
      className={cn('md:hidden', className)}
    >
      <Menu className="h-5 w-5" />
    </Button>
  );
}
