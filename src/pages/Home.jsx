import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Lightbulb,
  Box,
  Users,
  Rocket,
  TrendingUp,
  CheckCircle,
  BarChart3,
  Target
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 pt-12 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-2 mb-8">
            <span className="text-indigo-600 text-sm font-medium">🚀 Taking Health Assessment Test</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Know Where Your{' '}
            <span className="text-indigo-600">
              Startup<br />Stands
            </span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
            Get a comprehensive health check across <span className="text-indigo-600 font-medium">Idea</span>, <span className="text-teal-600 font-medium">Product</span>, <span className="text-blue-600 font-medium">Team</span>, and <span className="text-purple-600 font-medium">Execution</span>. Receive AI-powered insights and actionable recommendations to improve your startup's performance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to={createPageUrl('Assessment')}>
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg shadow-lg">
                Start Assessment
              </Button>
            </Link>
            <Link to={createPageUrl('Assessment')}>
              <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-6 text-lg">
                View History
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap gap-3 justify-center text-sm">
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Get clear insights</span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
              <BarChart3 className="w-4 h-4 text-blue-600" />
              <span className="text-gray-700">In-depth analysis</span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
              <Target className="w-4 h-4 text-purple-600" />
              <span className="text-gray-700">Actionable recommendations</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Four Pillars Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">
              Four Pillars of Startup Health
            </h2>
            <p className="text-gray-600 text-center mb-12">
              Our comprehensive framework evaluates your startup across four critical dimensions
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center mb-4">
                    <Lightbulb className="w-7 h-7 text-orange-600" />
                  </div>
                  <CardTitle className="text-gray-900 text-xl">Idea Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Evaluate problem severity and market potential</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-teal-100 flex items-center justify-center mb-4">
                    <Box className="w-7 h-7 text-teal-600" />
                  </div>
                  <CardTitle className="text-gray-900 text-xl">Product Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Measure demand and product-market fit</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-4">
                    <Users className="w-7 h-7 text-blue-600" />
                  </div>
                  <CardTitle className="text-gray-900 text-xl">Team Dynamics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Assess co-founder relationships and experience</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mb-4">
                    <Rocket className="w-7 h-7 text-purple-600" />
                  </div>
                  <CardTitle className="text-gray-900 text-xl">Execution Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Track CLV:CAC ratio and valuation</p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Zone Explanation */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">
            Understanding Your Zone
          </h2>
          <p className="text-gray-600 text-center mb-12">
            Your total score determines which zone your startup falls into
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center mb-4">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-green-800 text-xl">Green Zone</CardTitle>
                <p className="text-green-700 text-sm">Strong performance above 75</p>
              </CardHeader>
              <CardContent className="text-green-900">
                Excellent progress across all pillars. Great work—keep building momentum and scaling sustainably.
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-yellow-500 flex items-center justify-center mb-4">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-yellow-800 text-xl">Yellow Zone</CardTitle>
                <p className="text-yellow-700 text-sm">Good, needs fix: Score 50–74</p>
              </CardHeader>
              <CardContent className="text-yellow-900">
                Good news! Your startup needs important targeted improvements for optimal growth potential.
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-red-50 to-rose-50 border-red-200">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-red-500 flex items-center justify-center mb-4">
                  <BarChart3 className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-red-800 text-xl">Red Zone</CardTitle>
                <p className="text-red-700 text-sm">Critical issues: Significant improvements needed for optimal startup viability</p>
              </CardHeader>
              <CardContent className="text-red-900">
                Critical issues. Significant improvements needed for optimal startup viability.
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center shadow-2xl"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Assess Your Startup?
          </h2>
          <p className="text-indigo-100 mb-8 max-w-xl mx-auto text-lg">
            Take the comprehensive assessment and get instant insights into your startup's health
          </p>
          <Link to={createPageUrl('Assessment')}>
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-50 px-10 py-6 text-lg font-semibold shadow-lg">
              Start Assessment Now
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}