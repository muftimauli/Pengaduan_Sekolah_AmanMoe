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
  Folder,
  Users,
  GraduationCap,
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

  // ================= TAMBAHAN =================
  {
    label: 'Kategori',
    href: '/dashboard/kategori',
    icon: <Folder className="w-5 h-5" />,
    roles: ['admin'],
  },
  {
    label: 'Data User',
    href: '/dashboard/users',
    icon: <Users className="w-5 h-5" />,
    roles: ['admin'],
  },
  {
    label: 'Data Siswa',
    href: '/dashboard/siswa',
    icon: <GraduationCap className="w-5 h-5" />,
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
      {/* HEADER / LOGO */}
      <div className="p-6 border-b border-green-900/30 flex items-center gap-3">
        <img
          src="/images/smkm4-new-revisi.png"
          alt="logo"
          className="w-10 h-10 object-contain"
        />
        <div>
          <h2 className="text-lg font-bold text-green-900">
            Lapor Aman
          </h2>
          <p className="text-xs text-green-700">
            Dashboard Admin
          </p>
        </div>
      </div>

      {/* ROLE */}
      <div className="px-6 py-3 text-sm text-green-700 border-b border-green-900/20">
        {user?.role === 'admin' && 'Administrator'}
        {user?.role === 'petugas' && 'Petugas'}
      </div>

      {/* NAV */}
      <nav className="flex-1 p-4 space-y-2">
        {filteredNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium',
              pathname === item.href
                ? 'bg-green-600 text-white shadow-md'
                : 'text-green-900 hover:bg-green-100'
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* USER INFO */}
      <div className="p-4 border-t border-green-900/20">
        <div className="mb-4 p-4 bg-green-100 rounded-xl">
          <p className="text-xs text-green-700 mb-1">
            Login sebagai:
          </p>
          <p className="text-sm font-semibold text-green-900">
            {user?.nama}
          </p>
          <p className="text-xs text-green-700">
            {user?.email}
          </p>
        </div>

        <Button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* MOBILE BUTTON */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-green-700 text-white shadow"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:flex w-64 h-screen bg-gradient-to-b from-green-50 to-green-100 border-r border-green-200 flex-col fixed left-0 top-0">
        {NavContent}
      </div>

      {/* MOBILE */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/40 pt-16">
          <div className="w-64 h-full bg-green-50 border-r border-green-200 flex flex-col shadow-xl">
            {NavContent}
          </div>
        </div>
      )}
    </>
  );
}