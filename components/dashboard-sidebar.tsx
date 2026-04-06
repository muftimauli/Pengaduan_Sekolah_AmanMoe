'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  FileText,
  BarChart3,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles: string[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: ['admin', 'petugas'],
  },
  {
    label: 'All Reports',
    href: '/dashboard/all-reports',
    icon: <FileText className="w-5 h-5" />,
    roles: ['admin', 'petugas'],
  },
  {
    label: 'Statistics',
    href: '/dashboard/statistics',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: ['admin'],
  },
];

export function DashboardSidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const filteredNavItems = NAV_ITEMS.filter((item) =>
    item.roles.includes(user?.role || '')
  );

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const NavContent = (
    <>
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-2xl font-bold text-white">Lapor Aman</h2>

        <p className="text-sm text-slate-400 mt-1">
          {user?.role === 'petugas' && 'Petugas'}
          {user?.role === 'admin' && 'Administrator'}
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {filteredNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
              pathname === item.href
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-700/50'
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="mb-4 p-4 bg-slate-700/50 rounded-lg">
          <p className="text-xs text-slate-400 mb-1">Logged in as:</p>
          <p className="text-sm font-medium text-white">{user?.nama}</p>
          <p className="text-xs text-slate-400 mt-1">{user?.email}</p>
        </div>

        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full gap-2 border-slate-600 text-slate-200 hover:bg-slate-700 bg-transparent"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-64 h-screen bg-slate-800 border-r border-slate-700 flex-col fixed left-0 top-0">
        {NavContent}
      </div>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50 pt-16">
          <div className="w-64 h-full bg-slate-800 border-r border-slate-700 flex flex-col">
            {NavContent}
          </div>
        </div>
      )}
    </>
  );
}