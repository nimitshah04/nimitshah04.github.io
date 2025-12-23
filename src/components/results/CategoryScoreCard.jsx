import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Box, Users, Rocket, ChevronRight } from 'lucide-react';
import { formatNumber } from '../shared/formatNumber';

const categoryConfig = {
  idea: {
    icon: Lightbulb,
    label: 'Idea',
    weight: '20%',
    color: 'from-amber-500 to-orange-600'
  },
  product: {
    icon: Box,
    label: 'Product',
    weight: '20%',
    color: 'from-blue-500 to-indigo-600'
  },
  team: {
    icon: Users,
    label: 'Team',
    weight: '25%',
    color: 'from-purple-500 to-pink-600'
  },
  execution: {
    icon: Rocket,
    label: 'Execution',
    weight: '35%',
    color: 'from-rose-500 to-red-600'
  }
};

function getZoneColor(score) {
  if (score >= 75) return 'text-emerald-400';
  if (score >= 50) return 'text-amber-400';
  return 'text-rose-400';
}

function getZoneLabel(score) {
  if (score >= 75) return 'Green';
  if (score >= 50) return 'Yellow';
  return 'Red';
}

export default function CategoryScoreCard({ category, score, metrics, delay = 0 }) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden hover:border-slate-600 transition-colors"
    >
      <div className={`h-1.5 bg-gradient-to-r ${config.color}`} />
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">{config.label}</h3>
              <span className="text-xs text-slate-500">Weight: {config.weight}</span>
            </div>
          </div>
          <div className="text-right">
            <span className={`text-2xl font-bold ${getZoneColor(score)}`}>
              {formatNumber(Math.round(score))}
            </span>
            <span className={`block text-xs ${getZoneColor(score)}`}>
              {getZoneLabel(score)}
            </span>
          </div>
        </div>

        <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.8, delay: delay + 0.2 }}
            className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${config.color}`}
          />
        </div>

        {metrics && metrics.length > 0 && (
          <div className="mt-4 space-y-2">
            {metrics.slice(0, 3).map((metric, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="text-slate-400 truncate flex-1">{metric.name}</span>
                <span className={`ml-2 font-medium ${
                  metric.zone === 'green' ? 'text-emerald-400' :
                  metric.zone === 'yellow' ? 'text-amber-400' : 'text-rose-400'
                }`}>
                  {metric.zone}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}