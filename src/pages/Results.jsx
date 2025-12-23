import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RefreshCw, Download, Share2, ArrowLeft, Loader2 } from 'lucide-react';

import ZoneIndicator from '@/components/results/ZoneIndicator';
import CategoryScoreCard from '@/components/results/CategoryScoreCard';
import MetricBreakdown from '@/components/results/MetricBreakdown';
import FeedbackReport from '@/components/results/FeedbackReport';
import ProgressComparison from '@/components/results/ProgressComparison';

export default function Results() {
  const [assessment, setAssessment] = useState(null);
  const [previousAssessment, setPreviousAssessment] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAssessment();
  }, []);

  const loadAssessment = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) {
      setIsLoading(false);
      return;
    }

    try {
      const assessments = await base44.entities.Assessment.filter({ id });
      if (assessments.length > 0) {
        setAssessment(assessments[0]);

        // Load previous assessment for comparison
        if (assessments[0].company_name && assessments[0].week_number > 1) {
          const previous = await base44.entities.Assessment.filter(
            { 
              company_name: assessments[0].company_name,
              week_number: assessments[0].week_number - 1 
            },
            '-created_date',
            1
          );
          if (previous.length > 0) {
            setPreviousAssessment(previous[0]);
          }
        }
      }
    } catch (error) {
      console.error('Error loading assessment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-white mb-4">Assessment not found</h2>
        <Link to={createPageUrl('Assessment')}>
          <Button className="bg-emerald-500 hover:bg-emerald-600">
            Start New Assessment
          </Button>
        </Link>
      </div>
    );
  }

  const categoryMetrics = {
    idea: assessment.metric_breakdown?.filter(m => m.category === 'idea') || [],
    product: assessment.metric_breakdown?.filter(m => m.category === 'product') || [],
    team: assessment.metric_breakdown?.filter(m => m.category === 'team') || [],
    execution: assessment.metric_breakdown?.filter(m => m.category === 'execution') || []
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <Link to={createPageUrl('Assessment')} className="inline-flex items-center text-slate-400 hover:text-white mb-2">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Assessment
            </Link>
            <h1 className="text-3xl font-bold text-white">
              {assessment.company_name}
            </h1>
            <p className="text-slate-400">
              Week {assessment.week_number || 1} Assessment • {new Date(assessment.assessment_date).toLocaleDateString()}
            </p>
          </div>
          
          <div className="flex gap-3">
            <Link to={createPageUrl('Assessment')}>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                <RefreshCw className="w-4 h-4 mr-2" />
                Retake
              </Button>
            </Link>
          </div>
        </div>

        {/* Zone Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <ZoneIndicator zone={assessment.overall_zone} score={assessment.overall_score} />
        </motion.div>

        {/* Week over Week Comparison */}
        {previousAssessment && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <ProgressComparison 
              currentAssessment={assessment} 
              previousAssessment={previousAssessment} 
            />
          </motion.div>
        )}

        {/* Category Scores */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <CategoryScoreCard 
            category="idea" 
            score={assessment.idea_score} 
            metrics={categoryMetrics.idea}
            delay={0.2}
          />
          <CategoryScoreCard 
            category="product" 
            score={assessment.product_score} 
            metrics={categoryMetrics.product}
            delay={0.3}
          />
          <CategoryScoreCard 
            category="team" 
            score={assessment.team_score} 
            metrics={categoryMetrics.team}
            delay={0.4}
          />
          <CategoryScoreCard 
            category="execution" 
            score={assessment.execution_score} 
            metrics={categoryMetrics.execution}
            delay={0.5}
          />
        </div>

        {/* Tabs for detailed views */}
        <Tabs defaultValue="breakdown" className="mt-8">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="breakdown" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400">
              Metric Breakdown
            </TabsTrigger>
            <TabsTrigger value="feedback" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400">
              Improvement Plan
            </TabsTrigger>
          </TabsList>

          <TabsContent value="breakdown" className="mt-6">
            <MetricBreakdown metrics={assessment.metric_breakdown || []} />
          </TabsContent>

          <TabsContent value="feedback" className="mt-6">
            <FeedbackReport 
              improvements={assessment.feedback_report?.improvements || []}
              weeklyGoals={assessment.weekly_goals || []}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}