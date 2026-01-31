'use client';

import { motion } from 'framer-motion';
import { FiTrendingDown, FiZap, FiStar, FiCpu, FiMonitor, FiSun } from 'react-icons/fi';

interface Badge {
  text: string;
  icon: React.ReactNode;
  delay: number;
  position: { top?: string; bottom?: string; left?: string; right?: string };
}

const badges: Badge[] = [
  {
    text: '96% Cheaper',
    icon: <FiTrendingDown className="w-4 h-4" />,
    delay: 0,
    position: { top: '5%', left: '-5%' },
  },
  {
    text: 'AI-Powered',
    icon: <FiCpu className="w-4 h-4" />,
    delay: 0.2,
    position: { top: '25%', left: '-5%' },
  },
  {
    text: '4K Resolution',
    icon: <FiMonitor className="w-4 h-4" />,
    delay: 0.4,
    position: { top: '50%', right: '-5%' },
  },
  {
    text: 'Studio Lighting',
    icon: <FiSun className="w-4 h-4" />,
    delay: 0.6,
    position: { top: '75%', right: '-5%' },
  },
  {
    text: '10x Faster',
    icon: <FiZap className="w-4 h-4" />,
    delay: 0.8,
    position: { bottom: '25%', left: '-5%' },
  },
  {
    text: 'Studio Quality',
    icon: <FiStar className="w-4 h-4" />,
    delay: 1,
    position: { bottom: '5%', left: '-5%' },
  },
];

export default function FloatingBadges() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {badges.map((badge, index) => (
        <motion.div
          key={index}
          className="absolute bg-gradient-to-r from-blue-500/20 to-blue-600/20 backdrop-blur-md border border-blue-500/30 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg"
          style={badge.position}
          initial={{ opacity: 0, scale: 0, x: -20 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { delay: badge.delay, duration: 0.5 },
            scale: { delay: badge.delay, duration: 0.5 },
            x: { delay: badge.delay, duration: 0.5 },
            y: {
              delay: badge.delay + 1,
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          <span className="text-blue-600">{badge.icon}</span>
          <span className="text-sm font-bold text-slate-900 whitespace-nowrap">
            {badge.text}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
