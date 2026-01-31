'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMenu,
  FiX,
  FiArrowRight,
  FiUser,
  FiSettings,
  FiLogOut,
  FiZap,
  FiChevronDown,
} from 'react-icons/fi';
import { useAuth } from '@/contexts/AuthContext';
import { useCredits } from '@/store/creditsStore';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, loading: authLoading } = useAuth();
  const { credits } = useCredits();
  
  // Only show credits if user is logged in
  const showCredits = user && credits > 0;

  // Check if we're on dashboard (don't show navbar there, use sidebar instead)
  const isDashboard = pathname?.startsWith('/dashboard');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut();
    setUserMenuOpen(false);
    router.push('/');
  };

  // Don't show navbar on dashboard pages
  if (isDashboard) {
    return null;
  }

  const howItWorksHref = pathname === '/' ? '#features' : '/#features';

  const navLinks = [
    { name: 'How it Works', href: howItWorksHref },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Gallery', href: '/gallery' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-lg'
          : 'bg-white/90 backdrop-blur-md border-b border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
          >
            <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-blue-600 transition">
              Vision Studio AI
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-blue-600 transition font-medium text-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {authLoading ? (
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            ) : user ? (
              <>
                {/* Credits Display */}
                {showCredits && (
                  <div className="hidden sm:flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                    <FiZap className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-semibold text-blue-600">{credits}</span>
                    <span className="text-xs text-slate-600">Credits</span>
                  </div>
                )}

                {/* User Avatar with Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 hover:border-blue-500/40 transition"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center">
                      <FiUser className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-slate-700 max-w-[120px] truncate">
                      {user.email?.split('@')[0] || 'User'}
                    </span>
                    <FiChevronDown className={`w-4 h-4 text-slate-600 transition ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-48 bg-white backdrop-blur-xl rounded-xl border border-slate-200 shadow-xl overflow-hidden"
                      >
                        <div className="p-2">
                          <Link
                            href="/dashboard"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-700 hover:bg-blue-50 transition"
                          >
                            <FiZap className="w-4 h-4 text-blue-600" />
                            <span className="text-sm">Go to Dashboard</span>
                          </Link>
                          <Link
                            href="/dashboard/settings"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-700 hover:bg-blue-50 transition"
                          >
                            <FiSettings className="w-4 h-4 text-slate-500" />
                            <span className="text-sm">Settings</span>
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                          >
                            <FiLogOut className="w-4 h-4" />
                            <span className="text-sm">Logout</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                {/* Not Logged In */}
                <Link
                  href="/login"
                  className="hidden sm:block text-slate-600 hover:text-blue-600 transition font-medium text-sm"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="luxury-gradient text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2 text-sm shadow-md"
                >
                  Start Creating for Free
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-600 hover:text-slate-900 transition p-2"
            >
              {mobileMenuOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-slate-200"
            >
              <div className="py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                  >
                    {link.name}
                  </Link>
                ))}
                {user ? (
                  <>
                    <div className="px-4 py-2 border-t border-slate-200 mt-2">
                      {showCredits && (
                        <div className="flex items-center gap-2 text-sm text-slate-700 mb-2">
                          <FiZap className="w-4 h-4 text-blue-600" />
                          <span>{credits} Credits</span>
                        </div>
                      )}
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      >
                        Go to Dashboard
                      </Link>
                      <Link
                        href="/dashboard/settings"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      >
                        Settings
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setMobileMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block mx-4 mt-2 luxury-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition text-center shadow-md"
                    >
                      Start Creating for Free
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Click outside to close dropdown */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserMenuOpen(false)}
        />
      )}
    </nav>
  );
}
