import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Lightbulb, Target, ExternalLink, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

function ImprovementItem({ improvement, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6"
    >
      <div className="flex items-start gap-4">
        <div className={`
          w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
          ${improvement.priority === 'high' ? 'bg-rose-500/20' : 
            improvement.priority === 'medium' ? 'bg-amber-500/20' : 'bg-blue-500/20'}
        `}>
          <AlertTriangle className={`w-5 h-5 ${
            improvement.priority === 'high' ? 'text-rose-400' : 
            improvement.priority === 'medium' ? 'text-amber-400' : 'text-blue-400'
          }`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h4 className="font-semibold text-white">{improvement.metric}</h4>
            <Badge variant="outline" className={`
              ${improvement.priority === 'high' ? 'border-rose-500 text-rose-400' : 
                improvement.priority === 'medium' ? 'border-amber-500 text-amber-400' : 'border-blue-500 text-blue-400'}
            `}>
              {improvement.priority} priority
            </Badge>
          </div>
          
          <p className="text-slate-400 mb-4">{improvement.why_it_matters}</p>
          
          <div className="space-y-3">
            <h5 className="text-sm font-medium text-emerald-400 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Improvement Steps
            </h5>
            <ul className="space-y-2">
              {improvement.steps?.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {improvement.target_value && (
            <div className="mt-4 flex items-center gap-2 p-3 bg-slate-900 rounded-lg">
              <Target className="w-4 h-4 text-amber-400" />
              <span className="text-sm text-slate-400">Target for next week:</span>
              <span className="text-sm font-medium text-white">{improvement.target_value}</span>
            </div>
          )}
          
          {improvement.sources && improvement.sources.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {improvement.sources.map((source, idx) => (
                <a
                  key={idx}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
                >
                  <ExternalLink className="w-3 h-3" />
                  {source.title}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function FeedbackReport({ improvements, weeklyGoals }) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-400" />
          Areas for Improvement
        </h3>
        <div className="space-y-4">
          {improvements?.map((improvement, idx) => (
            <ImprovementItem key={improvement.metric} improvement={improvement} index={idx} />
          ))}
        </div>
      </div>

      {weeklyGoals && weeklyGoals.length > 0 && (
        <Card className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/30">
          <CardHeader>
            <CardTitle className="text-emerald-400 flex items-center gap-2">
              <Target className="w-5 h-5" />
              Weekly Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {weeklyGoals.map((goal, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-white">{idx + 1}</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{goal.goal}</p>
                    <p className="text-slate-400 text-sm">{goal.metric} • Target: {goal.target}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}