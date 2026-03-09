'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Upload, LayoutDashboard, LogOut } from 'lucide-react';
import { useLogout } from '@/hooks/useAuth';
import { useAuth } from '@/store/auth.context';
import { cn } from '@/utils/helpers';

const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/upload',    label: 'Upload',    icon: Upload },
];

export function Navbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const logout = useLogout();

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-blue-600">
            <FileText className="h-5 w-5" />
            DocPlatform
          </Link>
          <nav className="flex gap-1">
            {NAV.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors',
                  pathname.startsWith(href)
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {user && (
            <span className="text-sm text-gray-500">
              {user.email}
              {user.role === 'admin' && (
                <span className="ml-1.5 rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">Admin</span>
              )}
            </span>
          )}
          <button
            onClick={() => logout.mutate()}
            className="flex items-center gap-1 rounded-md px-2 py-1.5 text-sm text-gray-600 hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
