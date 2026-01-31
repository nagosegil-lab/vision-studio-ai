'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiRefreshCw, FiAlertCircle, FiShare2, FiCreditCard, FiTrendingUp } from 'react-icons/fi';
import { AgentAction } from '@/lib/agent/boss';

const ACTION_ICONS: Record<AgentAction['type'], typeof FiAlertCircle> = {
  refund: FiCreditCard,
  marketing: FiShare2,
  stats: FiTrendingUp,
  error_handling: FiAlertCircle,
  webhook: FiShare2,
  retention: FiCreditCard,
  upsell: FiTrendingUp,
  quality_control: FiAlertCircle,
  viral_growth: FiShare2,
};

const ACTION_COLORS: Record<AgentAction['type'], string> = {
  refund: 'text-green-400',
  marketing: 'text-blue-400',
  stats: 'text-amber-400',
  error_handling: 'text-red-400',
  webhook: 'text-purple-400',
  retention: 'text-blue-400',
  upsell: 'text-amber-400',
  quality_control: 'text-red-400',
  viral_growth: 'text-purple-400',
};

export default function AgentLogsPage() {
  const [logs, setLogs] = useState<AgentAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<AgentAction['type'] | 'all'>('all');

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/agent-logs');
      if (response.ok) {
        const data = await response.json();
        setLogs(data.logs || []);
      }
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    // Refresh every 30 seconds
    const interval = setInterval(fetchLogs, 30000);
    return () => clearInterval(interval);
  }, []);

  const filteredLogs = filter === 'all' 
    ? logs 
    : logs.filter(log => log.type === filter);

  const formatTimestamp = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'short',
      timeStyle: 'medium',
    }).format(d);
  };

  const formatActionDetails = (action: AgentAction): string => {
    switch (action.type) {
      case 'refund':
        return `Refunded ${action.details.amount || 1} credit(s) to user ${action.details.userId || 'unknown'}. Reason: ${action.details.reason || 'N/A'}`;
      case 'marketing':
        return `Generated ${action.details.productType || 'unknown'} style post${action.details.webhookSent ? ' (sent to webhook)' : ''}`;
      case 'stats':
        return (action.details.report as string) || 'Sales statistics checked';
      case 'error_handling':
        return `Error: ${action.details.error || 'Unknown'}. Credits refunded: ${action.details.creditsRefunded ? 'Yes' : 'No'}`;
      case 'webhook':
        return `Sent to ${action.details.platform || 'unknown'} platform${action.details.imageUrl ? ' (with image)' : ''}`;
      default:
        return JSON.stringify(action.details);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-50 mb-2">AI Agent Logs</h1>
              <p className="text-slate-400">Monitor autonomous actions taken by the AI Business Manager</p>
            </div>
            <button
              onClick={fetchLogs}
              disabled={loading}
              className="luxury-gradient text-slate-950 px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <FiRefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            {(['all', 'refund', 'marketing', 'stats', 'error_handling', 'webhook', 'retention', 'upsell', 'quality_control', 'viral_growth'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === type
                    ? 'luxury-gradient text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Logs List */}
        {loading && logs.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <FiRefreshCw className="w-8 h-8 animate-spin text-amber-400" />
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-12 text-center">
            <FiAlertCircle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No agent actions found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLogs.map((log) => {
              const Icon = ACTION_ICONS[log.type];
              const color = ACTION_COLORS[log.type];

              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center flex-shrink-0 ${color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-slate-50">{log.action}</h3>
                        <span className="text-sm text-slate-400">{formatTimestamp(log.timestamp)}</span>
                      </div>
                      <p className="text-slate-300 mb-3">{formatActionDetails(log)}</p>
                      {log.type === 'marketing' && Boolean(log.details.postText) && (
                        <div className="bg-slate-800/50 rounded-lg p-4 mb-3">
                          <p className="text-slate-200 italic">&quot;{String(log.details.postText)}&quot;</p>
                        </div>
                      )}
                      {log.userId && (
                        <div className="text-sm text-slate-400">
                          User ID: <span className="text-slate-300 font-mono">{log.userId}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
