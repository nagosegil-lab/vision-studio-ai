'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FiUser, 
  FiMail, 
  FiCreditCard, 
  FiSave, 
  FiEdit2,
  FiCheckCircle,
  FiCalendar,
  FiDollarSign
} from 'react-icons/fi';
import { useCredits } from '@/store/creditsStore';

export default function SettingsPage() {
  const { credits, isPremium } = useCredits();
  const [userName, setUserName] = useState<string>('Guest');
  const [userEmail, setUserEmail] = useState<string>('');
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    const storedEmail = localStorage.getItem('userEmail');
    if (storedName) setUserName(storedName);
    if (storedEmail) setUserEmail(storedEmail);
  }, []);

  const handleSave = () => {
    if (userName) {
      localStorage.setItem('userName', userName);
    }
    if (userEmail) {
      localStorage.setItem('userEmail', userEmail);
    }
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Mock payment history - in production, fetch from database
  const paymentHistory = [
    {
      id: '1',
      date: new Date('2024-01-15'),
      amount: 19.00,
      credits: 20,
      pack: 'Starter Pack',
      status: 'completed',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-50 mb-2">Settings</h1>
        <p className="text-slate-400">Manage your account and preferences</p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="mb-6 p-4 bg-green-900/20 border border-green-500/30 rounded-xl text-green-400 flex items-center gap-3"
        >
          <FiCheckCircle className="w-5 h-5 flex-shrink-0" />
          <span>Settings saved successfully!</span>
        </motion.div>
      )}

      {/* Account Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8 mb-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center">
              <FiUser className="w-5 h-5 text-amber-400" />
            </div>
            <h2 className="text-xl font-bold text-slate-50">Account Information</h2>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition"
            >
              <FiEdit2 className="w-4 h-4" />
              Edit
            </button>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <FiUser className="w-4 h-4 inline mr-2" />
              Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-slate-800 border border-amber-500/20 rounded-xl px-4 py-3 text-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-transparent"
                placeholder="Your name"
              />
            ) : (
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-50">
                {userName || 'Not set'}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <FiMail className="w-4 h-4 inline mr-2" />
              Email
            </label>
            {isEditing ? (
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full bg-slate-800 border border-amber-500/20 rounded-xl px-4 py-3 text-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-transparent"
                placeholder="your@email.com"
              />
            ) : (
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-50">
                {userEmail || 'Not set'}
              </div>
            )}
          </div>

          {isEditing && (
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleSave}
                className="luxury-gradient text-slate-950 px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition flex items-center gap-2"
              >
                <FiSave className="w-4 h-4" />
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-6 py-3 rounded-xl font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Account Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center">
            <FiCreditCard className="w-5 h-5 text-blue-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-50">Account Status</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="text-sm text-slate-400 mb-1">Credits</div>
            <div className="text-3xl font-bold text-amber-400 mb-2">{credits}</div>
            <div className="text-xs text-slate-500">Available credits</div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="text-sm text-slate-400 mb-1">Membership</div>
            <div className="text-3xl font-bold text-slate-50 mb-2">
              {isPremium ? 'Premium' : 'Free'}
            </div>
            <div className="text-xs text-slate-500">
              {isPremium ? 'Watermark-free downloads' : 'Upgrade to Premium'}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Payment History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/10 flex items-center justify-center">
            <FiDollarSign className="w-5 h-5 text-green-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-50">Payment History</h2>
        </div>

        {paymentHistory.length === 0 ? (
          <div className="text-center py-12">
            <FiCreditCard className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-2">No payment history</p>
            <p className="text-sm text-slate-500">
              Your transactions will appear here after purchase
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {paymentHistory.map((payment) => (
              <div
                key={payment.id}
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50"
              >
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-slate-50">{payment.pack}</h3>
                      <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                        {payment.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <div className="flex items-center gap-1">
                        <FiCalendar className="w-4 h-4" />
                        {payment.date.toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <FiCreditCard className="w-4 h-4" />
                        {payment.credits} credits
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-amber-400">
                      ${payment.amount.toFixed(2)}
                    </div>
                    <div className="text-xs text-slate-500">USD</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
