'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Calendar, Users, UserCheck,
  Dumbbell, CreditCard, BarChart3, Leaf, Settings,
  ChevronRight, Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

const adminNav: NavItem[] = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/trainers', label: 'Trainers', icon: UserCheck },
  { href: '/admin/services', label: 'Services', icon: Dumbbell },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
];

const trainerNav: NavItem[] = [
  { href: '/trainer', label: 'My Schedule', icon: Clock },
  { href: '/trainer/clients', label: 'Clients', icon: Users },
  { href: '/trainer/availability', label: 'Availability', icon: Calendar },
];

interface SidebarProps {
  role: 'admin' | 'trainer';
  userName?: string;
}

export function Sidebar({ role, userName }: SidebarProps) {
  const pathname = usePathname();
  const nav = role === 'admin' ? adminNav : trainerNav;

  return (
    <aside className="flex h-screen w-64 flex-col bg-sage-900 text-sage-100">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 px-6 border-b border-sage-800">
        <Leaf className="h-6 w-6 text-sage-400" />
        <span className="font-heading text-lg font-semibold text-white">Pelates</span>
        <span className="ml-auto rounded text-xs px-1.5 py-0.5 bg-sage-700 text-sage-300 capitalize">
          {role}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== '/admin' && href !== '/trainer' && pathname.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors group',
                    active
                      ? 'bg-sage-700 text-white'
                      : 'text-sage-300 hover:bg-sage-800 hover:text-white',
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                  {active && <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-60" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User */}
      <div className="border-t border-sage-800 p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-sage-600 flex items-center justify-center text-sm font-semibold text-white">
            {userName?.[0]?.toUpperCase() ?? 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{userName ?? 'User'}</p>
            <p className="text-xs text-sage-400 capitalize">{role}</p>
          </div>
          <Link href="/settings" className="text-sage-400 hover:text-white transition-colors">
            <Settings className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
