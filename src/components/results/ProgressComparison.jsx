import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatNumber } from '../shared/formatNumber';

function getChangeIcon(change) {
  if (change > 0) return TrendingUp;
  if (change < 0) return TrendingDown;
  return Minus;
}

function getChangeColor(change) {
  if (change > 0) return 'text-emerald-400';
  if (change < 0) return 'text-rose-400';
  return 'text-slate-400';
}

export default function ProgressComparison({ currentAssessment, previousAssessment }) {
  if (!previousAssessment) return null;

  const overallChange = currentAssessment.overall_score - previousAssessment.overall_score;
  const ideaChange = currentAssessment.idea_score - previousAssessment.idea_score;
  const productChange = currentAssessment.product_score - previousAssessment.product_score;
  const teamChange = currentAssessment.team_score - previousAssessment.team_score;
  const executionChange = currentAssessment.execution_score - previousAssessment.execution_score;

  const categories = [
    { name: 'Idea', current: currentAssessment.idea_score, previous: previousAssessment.idea_score, change: ideaChange },
    { name: 'Product', current: currentAssessment.product_score, previous: previousAssessment.product_score, change: productChange },
    { name: 'Team', current: currentAssessment.team_score, previous: previousAssessment.team_score, change: teamChange },
    { name: 'Execution', current: currentAssessment.execution_score, previous: previousAssessment.execution_score, change: executionChange },
  ];

  const OverallIcon = getChangeIcon(overallChange);

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          Week {previousAssessment.week_number || 1}
          <ArrowRight className="w-4 h-4 text-slate-500" />
          Week {currentAssessment.week_number || 2} Comparison
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-6 p-4 bg-slate-900 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
            <span className="text-slate-400 text-sm">Overall Score Change</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xl font-bold text-white">
                {formatNumber(previousAssessment.overall_score?.toFixed(0))}
              </span>
              <ArrowRight className="w-5 h-5 text-slate-500" />
              <span className="text-2xl font-bold text-white">
                {formatNumber(currentAssessment.overall_score?.toFixed(0))}
              </span>
            </div>
            </div>
            <div className={`flex items-center gap-2 ${getChangeColor(overallChange)}`}>
            <OverallIcon className="w-6 h-6" />
            <span className="text-xl font-bold">
              {overallChange > 0 ? '+' : ''}{formatNumber(overallChange.toFixed(0))}
            </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, idx) => {
            const Icon = getChangeIcon(cat.change);
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-slate-900 rounded-xl"
              >
                <span className="text-slate-400 text-sm">{cat.name}</span>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-lg font-bold text-white">
                    {formatNumber(cat.current?.toFixed(0))}
                  </span>
                  <div className={`flex items-center gap-1 ${getChangeColor(cat.change)}`}>
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {cat.change > 0 ? '+' : ''}{formatNumber(cat.change.toFixed(0))}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 p-4 bg-slate-900 rounded-xl">
          <h4 className="text-white font-medium mb-2">Momentum Analysis</h4>
          <p className="text-slate-400 text-sm">
            {overallChange > 5 
              ? "🚀 Strong positive momentum! Your startup is showing significant improvement."
              : overallChange > 0 
                ? "📈 Positive progress. Keep building on this momentum."
                : overallChange === 0
                  ? "⏸️ Stagnation detected. Consider revisiting your weekly goals."
                  : overallChange > -5
                    ? "⚠️ Slight regression. Focus on the declining metrics."
                    : "🚨 Significant regression. Immediate attention needed on key areas."}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}