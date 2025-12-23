import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatNumber } from '../shared/formatNumber';

const zoneConfig = {
  green: {
    label: 'Green Zone',
    color: 'from-emerald-500 to-green-600',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    textColor: 'text-emerald-400',
    description: 'Your startup is performing well across key metrics',
    icon: TrendingUp
  },
  yellow: {
    label: 'Yellow Zone',
    color: 'from-amber-500 to-yellow-600',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    textColor: 'text-amber-400',
    description: 'Your startup has potential but needs attention in some areas',
    icon: Minus
  },
  red: {
    label: 'Red Zone',
    color: 'from-rose-500 to-red-600',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/30',
    textColor: 'text-rose-400',
    description: 'Critical areas need immediate attention',
    icon: TrendingDown
  }
};

export default function ZoneIndicator({ zone, score }) {
  const config = zoneConfig[zone] || zoneConfig.yellow;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`
        relative overflow-hidden rounded-3xl p-8
        ${config.bgColor} ${config.borderColor} border-2
      `}
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"
           style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }} />
      
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
        <div className={`
          w-32 h-32 rounded-full flex items-center justify-center
          bg-gradient-to-br ${config.color}
          shadow-lg shadow-${zone === 'green' ? 'emerald' : zone === 'yellow' ? 'amber' : 'rose'}-500/30
        `}>
          <div className="text-center">
            <span className="text-4xl font-bold text-white">{formatNumber(Math.round(score))}</span>
            <span className="text-white/80 text-sm block">/100</span>
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <Icon className={`w-6 h-6 ${config.textColor}`} />
            <h2 className={`text-2xl font-bold ${config.textColor}`}>
              {config.label}
            </h2>
          </div>
          <p className="text-slate-300 text-lg">{config.description}</p>
        </div>
      </div>
    </motion.div>
  );
}