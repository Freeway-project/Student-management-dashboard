import { Analytics } from '@vercel/analytics/react';
import { User } from './user';
import Providers from './providers';
import RoleSwapper from '@/components/RoleSwapper';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background">
          <main className="flex-1 flex flex-col bg-gray-50">
            <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white px-4 sm:px-6 justify-between shadow-sm">
              <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
              <User />
            </header>
            <div className="flex-1">
              {children}
            </div>
          </main>
          <Analytics />
          <RoleSwapper />
        </div>
      </SidebarProvider>
    </Providers>
  );
}


