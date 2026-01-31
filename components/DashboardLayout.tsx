'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  FiCamera, 
  FiImage, 
  FiCreditCard, 
  FiSettings, 
  FiHelpCircle, 
  FiMenu, 
  FiX,
  FiHome,
  FiArrowRight,
  FiLogOut
} from 'react-icons/fi';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCredits } from '@/store/creditsStore';
import { useAuth } from '@/contexts/AuthContext';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { name: 'Studio', href: '/dashboard/studio', icon: FiCamera, description: 'Transform your photos' },
  { name: 'My Gallery', href: '/dashboard/gallery', icon: FiImage, description: 'Your creations' },
  { name: 'Billing & Credits', href: '/dashboard/billing', icon: FiCreditCard, description: 'Purchase credits' },
  { name: 'Settings', href: '/dashboard/settings', icon: FiSettings, description: 'Account & preferences' },
  { name: 'Help & FAQ', href: '/dashboard/help', icon: FiHelpCircle, description: 'Get support' },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { credits, isPremium } = useCredits();
  const { user, signOut } = useAuth();
  
  const userName = user?.email?.split('@')[0] || 'Guest';
  const userEmail = user?.email || '';

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : -280,
        }}
        className="fixed inset-y-0 left-0 z-50 w-64 bg-slate-900/95 backdrop-blur-sm border-r border-amber-500/20 lg:translate-x-0"
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-amber-500/20">
            <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Vision Studio AI
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-slate-200"
            >
              <FiX className="w-6 h-6" />
            </button>
          </div>

          {/* User Welcome & Credits */}
          <div className="px-6 py-4 border-b border-amber-500/20">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-amber-500/20">
              <div className="text-xs text-slate-400 mb-1">Welcome back</div>
              <div className="text-lg font-semibold text-slate-50 mb-1 truncate">{userName}</div>
              <div className="text-xs text-slate-500 mb-3 truncate">{userEmail}</div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Credits</div>
                  <div className="text-2xl font-bold text-amber-400">{credits}</div>
                </div>
                {credits < 5 && (
                  <Link
                    href="/dashboard/billing"
                    className="text-xs luxury-gradient text-slate-950 px-3 py-1.5 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-1"
                    onClick={() => setSidebarOpen(false)}
                  >
                    Upgrade
                    <FiArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
              {isPremium && (
                <div className="mt-2 pt-2 border-t border-amber-500/20">
                  <div className="text-xs text-amber-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                    Premium Member
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    group flex items-start gap-3 px-4 py-3 rounded-xl transition-all
                    ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-500/20 to-amber-600/10 text-amber-400 border border-amber-500/30 shadow-lg shadow-amber-500/10'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${isActive ? 'text-amber-400' : ''}`} />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm">{item.name}</div>
                    <div className={`text-xs mt-0.5 ${isActive ? 'text-amber-300/70' : 'text-slate-500'}`}>
                      {item.description}
                    </div>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-amber-500/20 space-y-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-slate-400 hover:text-slate-200 text-sm transition group"
            >
              <FiHome className="w-4 h-4 group-hover:text-amber-400 transition" />
              Back to Home
            </Link>
            <button
              onClick={() => signOut()}
              className="w-full flex items-center gap-2 text-slate-400 hover:text-red-400 text-sm transition group mt-2"
            >
              <FiLogOut className="w-4 h-4 group-hover:text-red-400 transition" />
              Logout
            </button>
            <div className="text-xs text-slate-500 pt-2 border-t border-slate-800">
              <div>{userEmail}</div>
              <div className="mt-1">Vision Studio AI v1.0</div>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-sm border-b border-amber-500/20">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-400 hover:text-slate-200"
            >
              <FiMenu className="w-6 h-6" />
            </button>
            
            <div className="flex items-center gap-4 ml-auto">
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="text-slate-400">Credits:</span>
                <span className="font-bold text-amber-400">{credits}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
