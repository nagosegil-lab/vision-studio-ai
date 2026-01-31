'use client';

import { BackgroundStyle } from '@/types';
import { motion } from 'framer-motion';

interface BackgroundSelectorProps {
  selectedStyle: BackgroundStyle;
  onStyleChange: (style: BackgroundStyle) => void;
}

const styles = [
  {
    id: 'luxury' as BackgroundStyle,
    name: 'Luxury',
    description: 'Elegant and sophisticated',
    gradient: 'from-amber-100 to-yellow-100',
    borderColor: 'border-amber-400',
  },
  {
    id: 'nature' as BackgroundStyle,
    name: 'Nature',
    description: 'Natural and organic',
    gradient: 'from-green-100 to-emerald-100',
    borderColor: 'border-green-400',
  },
  {
    id: 'minimalist' as BackgroundStyle,
    name: 'Minimalist',
    description: 'Clean and simple',
    gradient: 'from-gray-100 to-slate-100',
    borderColor: 'border-gray-400',
  },
];

export default function BackgroundSelector({
  selectedStyle,
  onStyleChange,
}: BackgroundSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {styles.map((style) => (
        <motion.button
          key={style.id}
          onClick={() => onStyleChange(style.id)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`p-4 rounded-xl border-2 transition ${
            selectedStyle === style.id
              ? 'border-amber-500 bg-amber-500/20 shadow-lg shadow-amber-500/20'
              : 'border-amber-500/30 hover:border-amber-500/50 bg-slate-800/30'
          }`}
        >
          <div
            className={`w-full h-20 rounded-lg bg-gradient-to-br ${style.gradient} mb-3`}
          />
            <div className="text-left">
              <div className={`font-semibold ${selectedStyle === style.id ? 'text-amber-400' : 'text-slate-300'}`}>
                {style.name}
              </div>
              <div className={`text-xs mt-1 ${selectedStyle === style.id ? 'text-amber-500/80' : 'text-slate-500'}`}>
                {style.description}
              </div>
            </div>
        </motion.button>
      ))}
    </div>
  );
}
