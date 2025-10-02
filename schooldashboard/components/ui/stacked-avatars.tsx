'use client';

import React from 'react';
import { AvatarDisplay } from './avatar-upload';
import { cn } from '@/lib/utils';

interface User {
  id?: string;
  name: string;
  profilePicture?: string | null;
}

interface StackedAvatarsProps {
  users: User[];
  maxDisplay?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-10 h-10'
};

const textSizes = {
  sm: 'text-[8px]',
  md: 'text-xs',
  lg: 'text-sm'
};

export function StackedAvatars({
  users,
  maxDisplay = 5,
  size = 'sm',
  className
}: StackedAvatarsProps) {
  const displayUsers = users.slice(0, maxDisplay);
  const remainingCount = users.length - maxDisplay;

  if (users.length === 0) {
    return (
      <div className="flex items-center gap-1 text-xs text-gray-400">
        No users
      </div>
    );
  }

  return (
    <div className={cn('flex items-center', className)}>
      <div className="flex -space-x-2 hover:-space-x-1 transition-all">
        {displayUsers.map((user, index) => (
          <div
            key={user.id || index}
            className="relative inline-block ring-2 ring-white rounded-full transition-all hover:z-10 hover:scale-110"
            title={user.name}
          >
            <AvatarDisplay
              imageUrl={user.profilePicture}
              name={user.name}
              size={size}
              className="border-0"
            />
          </div>
        ))}
        {remainingCount > 0 && (
          <div
            className={cn(
              'relative inline-flex items-center justify-center rounded-full bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-white ring-2 ring-white font-semibold text-gray-700',
              sizeClasses[size],
              textSizes[size]
            )}
            title={`+${remainingCount} more`}
          >
            +{remainingCount}
          </div>
        )}
      </div>
    </div>
  );
}
