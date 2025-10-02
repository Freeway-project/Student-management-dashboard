'use client';

import { useAuth } from '@/lib/auth-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { AvatarDisplay } from '@/components/ui/avatar-upload';

export function User() {
  const { user, logout, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-10 w-10 rounded-full bg-gray-200 animate-pulse" />
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="relative h-10 w-10 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all hover:ring-2 hover:ring-blue-300 hover:ring-offset-2"
        >
          <AvatarDisplay
            imageUrl={user?.profilePicture}
            name={user?.name || 'User'}
            size="md"
            className="border-0"
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          {user ? (
            <div className="flex items-center gap-3">
              <AvatarDisplay
                imageUrl={user.profilePicture}
                name={user.name}
                size="sm"
              />
              <div className="flex flex-col space-y-1">
                <div className="font-medium">{user.name}</div>
                <div className="text-xs text-muted-foreground">{user.email}</div>
                <div className="text-xs text-muted-foreground capitalize">
                  {user.role.replace('_', ' ').toLowerCase()}
                </div>
              </div>
            </div>
          ) : (
            'My Account'
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {user && (
          <>
            <DropdownMenuItem asChild>
              <Link href="/dashboard/profile" className="cursor-pointer">
                Edit Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        {user ? (
          <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600">
            Sign Out
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem asChild>
            <Link href="/login" className="cursor-pointer">Sign In</Link>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}