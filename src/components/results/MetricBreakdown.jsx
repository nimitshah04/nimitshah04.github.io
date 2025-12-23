import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

const zoneColors = {
  green: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    icon: TrendingUp
  },
  yellow: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    icon: Minus
  },
  red: {
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/30',
    text: 'text-rose-400',
    icon: TrendingDown
  }
};

function MetricItem({ metric, index }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const config = zoneColors[metric.zone] || zoneColors.yellow;
  const Icon = config.icon;
  
  const scorePercentage = metric.maxScore ? (metric.currentScore / metric.maxScore) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger className="w-full">
          <div className={`
            flex items-start justify-between p-4 rounded-xl
            ${config.bg} ${config.border} border
            hover:bg-opacity-20 transition-all cursor-pointer
          `}>
            <div className="flex items-start gap-3 flex-1">
              <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center shrink-0`}>
                <Icon className={`w-4 h-4 ${config.text}`} />
              </div>
              <div className="text-left flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-white">{metric.name}</span>
                  <span className="text-slate-500 text-xs">({metric.category})</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className={`font-bold ${config.text} uppercase text-xs`}>
                    {metric.zone}
                  </span>
                  {metric.value !== undefined && (
                    <>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400 text-sm">
                        {metric.displayValue || metric.value}
                      </span>
                    </>
                  )}
                  {metric.currentScore !== undefined && metric.maxScore && (
                    <>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400 text-xs">
                        Score: {metric.currentScore}/{metric.maxScore}
                      </span>
                    </>
                  )}
                </div>
                {metric.currentScore !== undefined && metric.maxScore && (
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${scorePercentage}%` }}
                      transition={{ duration: 0.8, delay: index * 0.05 + 0.2 }}
                      className={`h-full ${
                        scorePercentage >= 75 ? 'bg-emerald-500' : 
                        scorePercentage >= 50 ? 'bg-amber-500' : 
                        'bg-rose-500'
                      }`}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="shrink-0 ml-2">
              {isOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="mt-2 p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-3">
            {metric.explanation && (
              <div>
                <p className="text-xs font-medium text-slate-400 mb-1">Why it matters</p>
                <p className="text-slate-300 text-sm">{metric.explanation}</p>
              </div>
            )}
            {metric.recommendation && (
              <div>
                <p className="text-xs font-medium text-emerald-400 mb-1">Recommendation</p>
                <p className="text-slate-400 text-sm">{metric.recommendation}</p>
              </div>
            )}
            <div className="flex items-center justify-between pt-2 border-t border-slate-700">
              {metric.impact && (
                <span className="text-xs text-slate-500">
                  Impact: {metric.impact}/20 points
                </span>
              )}
              {metric.currentScore !== undefined && metric.maxScore && (
                <span className="text-xs text-slate-500">
                  {scorePercentage.toFixed(0)}% of max score
                </span>
              )}
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </motion.div>
  );
}

export default function MetricBreakdown({ metrics }) {
  const categories = ['idea', 'product', 'team', 'execution'];
  
  return (
    <div className="space-y-8">
      {categories.map((category) => {
        const categoryMetrics = metrics.filter(m => m.category === category);
        if (categoryMetrics.length === 0) return null;

        return (
          <div key={category}>
            <h3 className="text-lg font-semibold text-white mb-4 capitalize">{category} Metrics</h3>
            <div className="space-y-3">
              {categoryMetrics.map((metric, idx) => (
                <MetricItem key={metric.name} metric={metric} index={idx} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}