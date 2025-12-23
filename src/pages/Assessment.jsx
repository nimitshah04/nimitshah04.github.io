import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { ArrowLeft, ArrowRight, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { createPageUrl } from '@/utils';

import StepIndicator from '@/components/assessment/StepIndicator';
import CompanyStep from '@/components/assessment/CompanyStep';
import IdeaStep from '@/components/assessment/IdeaStep';
import ProductStep from '@/components/assessment/ProductStep';
import TeamStep from '@/components/assessment/TeamStep';
import ExecutionStep from '@/components/assessment/ExecutionStep';

const STEPS = ['company', 'idea', 'product', 'team', 'execution'];

export default function Assessment() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState('company');
  const [completedSteps, setCompletedSteps] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    company: {},
    idea: {},
    product: {},
    team: {},
    execution: {}
  });

  const currentIndex = STEPS.indexOf(currentStep);

  const handleStepDataChange = (step, data) => {
    setFormData(prev => ({ ...prev, [step]: data }));
  };

  const goToNextStep = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    
    if (currentIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[currentIndex + 1]);
      window.scrollTo(0, 0);
    }
  };

  const goToPrevStep = () => {
    if (currentIndex > 0) {
      setCurrentStep(STEPS[currentIndex - 1]);
      window.scrollTo(0, 0);
    }
  };

  const processAssessment = async () => {
    setIsProcessing(true);
    
    try {
      // Calculate scores for each category
      const ideaScore = calculateIdeaScore(formData.idea, formData.company);
      const productScore = calculateProductScore(formData.product);
      const teamScore = calculateTeamScore(formData.team);
      
      // Get AI analysis for execution and qualitative metrics
      const aiAnalysis = await getAIAnalysis(formData);
      
      const executionScore = aiAnalysis.executionScore || calculateExecutionScore(formData.execution);
      
      // Calculate overall score with weights
      // Idea: 20%, Product: 20%, Team: 25%, Execution: 35%
      const overallScore = (ideaScore * 0.20) + (productScore * 0.20) + (teamScore * 0.25) + (executionScore * 0.35);
      
      // Determine zone
      let overallZone = 'red';
      if (overallScore >= 75) overallZone = 'green';
      else if (overallScore >= 50) overallZone = 'yellow';

      // Get previous assessments for this company
      const previousAssessments = await base44.entities.Assessment.filter(
        { company_name: formData.company.company_name },
        '-created_date',
        1
      );
      
      const weekNumber = previousAssessments.length > 0 
        ? (previousAssessments[0].week_number || 1) + 1 
        : 1;

      // Create assessment record
      const assessment = await base44.entities.Assessment.create({
        company_name: formData.company.company_name,
        website_url: formData.company.website_url,
        startup_age_months: formData.company.startup_age_months,
        assessment_date: new Date().toISOString().split('T')[0],
        idea_metrics: formData.idea,
        product_metrics: formData.product,
        team_metrics: formData.team,
        execution_metrics: formData.execution,
        idea_score: ideaScore,
        product_score: productScore,
        team_score: teamScore,
        execution_score: executionScore,
        overall_score: overallScore,
        overall_zone: overallZone,
        metric_breakdown: aiAnalysis.metricBreakdown || [],
        feedback_report: aiAnalysis.feedbackReport || {},
        weekly_goals: aiAnalysis.weeklyGoals || [],
        week_number: weekNumber
      });

      navigate(createPageUrl('Results') + `?id=${assessment.id}`);
    } catch (error) {
      console.error('Error processing assessment:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to process assessment. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  const calculateIdeaScore = (idea, company) => {
    let totalPoints = 0;
    let maxPoints = 0;

    // Website URL check
    if (!company.website_url) {
      totalPoints += 25; // Red
    } else {
      totalPoints += 90; // No penalty
    }
    maxPoints += 90;

    // Idea originality
    if (idea.idea_originality === 'new_category') totalPoints += 90;
    else if (idea.idea_originality === 'significant_differentiation') totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Customers interviewed
    if (idea.customers_interviewed >= 30) totalPoints += 90;
    else if (idea.customers_interviewed >= 10) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Problem confirmation
    if (idea.problem_confirmation_pct > 70) totalPoints += 90;
    else if (idea.problem_confirmation_pct >= 40) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Problem frequency
    if (idea.problem_frequency > 3) totalPoints += 90;
    else if (idea.problem_frequency >= 1) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Willingness to pay
    if (idea.willingness_to_pay_pct > 40) totalPoints += 90;
    else if (idea.willingness_to_pay_pct >= 20) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // TAM
    if (idea.tam >= 1000000000) totalPoints += 90;
    else if (idea.tam >= 100000000) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Market growth rate
    if (idea.market_growth_rate > 10) totalPoints += 90;
    else if (idea.market_growth_rate >= 3) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Qualitative metrics
    if (idea.problem_severity?.rating) {
      const confidence = idea.problem_severity.confidence === 'high' ? 1 : 
                         idea.problem_severity.confidence === 'medium' ? 0.75 : 0.5;
      const score = (idea.problem_severity.rating / 5) * 100 * confidence;
      totalPoints += score;
      maxPoints += 100;
    }

    if (idea.market_size_rating?.rating) {
      const confidence = idea.market_size_rating.confidence === 'high' ? 1 : 
                         idea.market_size_rating.confidence === 'medium' ? 0.75 : 0.5;
      const score = (idea.market_size_rating.rating / 5) * 100 * confidence;
      totalPoints += score;
      maxPoints += 100;
    }

    return maxPoints > 0 ? (totalPoints / maxPoints) * 100 : 0;
  };

  const calculateProductScore = (product) => {
    let totalPoints = 0;
    let maxPoints = 0;

    // Demand
    const demand = product.people_reached > 0 
      ? (product.users_willing_to_pay / product.people_reached) * 100 
      : 0;
    if (demand >= 30) totalPoints += 90;
    else if (demand >= 10) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // PMF (Sean Ellis test)
    if (product.pmf_very_disappointed >= 40) totalPoints += 90;
    else if (product.pmf_very_disappointed >= 10) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Product complexity
    if (product.product_complexity === 'one_sentence') totalPoints += 90;
    else if (product.product_complexity === 'requires_demo') totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // 30-day retention
    if (product.retention_30_day > 40) totalPoints += 90;
    else if (product.retention_30_day >= 20) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Churn rate
    if (product.monthly_churn < 5) totalPoints += 90;
    else if (product.monthly_churn <= 10) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    return maxPoints > 0 ? (totalPoints / maxPoints) * 100 : 0;
  };

  const calculateTeamScore = (team) => {
    let totalPoints = 0;
    let maxPoints = 0;

    // Cofounder relationship
    if (team.cofounder_relationship === 'highly_productive') totalPoints += 90;
    else if (team.cofounder_relationship === 'generally_good') totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Work reliability
    if (team.work_reliability === 'always') totalPoints += 90;
    else if (team.work_reliability === 'usually') totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Projects together
    if (team.projects_together >= 3) totalPoints += 90;
    else if (team.projects_together >= 1) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Technical cofounder
    if (team.technical_cofounder === 'yes') totalPoints += 90;
    else totalPoints += 25;
    maxPoints += 90;

    // Domain experience
    if (team.domain_experience_years > 3) totalPoints += 90;
    else if (team.domain_experience_years >= 1) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    // Startup experience
    if (team.founders_with_startup_exp >= 1) totalPoints += 90;
    else totalPoints += 25;
    maxPoints += 90;

    // Qualitative - cofounder knowledge
    if (team.cofounder_knowledge?.rating) {
      const confidence = team.cofounder_knowledge.confidence === 'high' ? 1 : 
                         team.cofounder_knowledge.confidence === 'medium' ? 0.75 : 0.5;
      const score = (team.cofounder_knowledge.rating / 5) * 100 * confidence;
      totalPoints += score;
      maxPoints += 100;
    }

    return maxPoints > 0 ? (totalPoints / maxPoints) * 100 : 0;
  };

  const calculateExecutionScore = (execution) => {
    let totalPoints = 0;
    let maxPoints = 0;

    // CLV:CAC ratio
    if (execution.clv && execution.cac && execution.cac > 0) {
      const ratio = execution.clv / execution.cac;
      if (ratio >= 3 && ratio < 4) totalPoints += 90;
      else if (ratio >= 4) totalPoints += 50;
      else totalPoints += 25;
      maxPoints += 90;
    }

    // Valuation
    if (execution.valuation >= 300000) totalPoints += 90;
    else if (execution.valuation >= 150000) totalPoints += 50;
    else totalPoints += 25;
    maxPoints += 90;

    return maxPoints > 0 ? (totalPoints / maxPoints) * 100 : 0;
  };

  const buildMetricBreakdown = (data, ideaScore, productScore, teamScore, executionScore) => {
    const breakdown = [];

    // Idea metrics - comprehensive breakdown
    if (!data.company.website_url) {
      breakdown.push({
        name: 'Website',
        category: 'idea',
        zone: 'red',
        value: 'No website',
        displayValue: 'Missing',
        currentScore: 25,
        maxScore: 90,
        explanation: 'Having a website is essential for credibility and customer acquisition',
        recommendation: 'Create a simple landing page with your value proposition',
        impact: 10
      });
    }

    // Idea originality
    const originalityScores = { new_category: 90, significant_differentiation: 50, incremental: 25 };
    const originalityScore = originalityScores[data.idea.idea_originality] || 25;
    breakdown.push({
      name: 'Idea Originality',
      category: 'idea',
      zone: originalityScore >= 75 ? 'green' : originalityScore >= 50 ? 'yellow' : 'red',
      value: data.idea.idea_originality,
      displayValue: data.idea.idea_originality?.replace(/_/g, ' '),
      currentScore: originalityScore,
      maxScore: 90,
      explanation: 'New categories have higher potential but require more market education',
      recommendation: originalityScore < 50 ? 'Focus on finding unique angles in your approach' : 'Good differentiation',
      impact: 12
    });

    // Customer interviews
    const interviewScore = data.idea.customers_interviewed >= 30 ? 90 : data.idea.customers_interviewed >= 10 ? 50 : 25;
    breakdown.push({
      name: 'Customer Interviews',
      category: 'idea',
      zone: data.idea.customers_interviewed >= 30 ? 'green' : data.idea.customers_interviewed >= 10 ? 'yellow' : 'red',
      value: data.idea.customers_interviewed,
      displayValue: `${data.idea.customers_interviewed} interviews`,
      currentScore: interviewScore,
      maxScore: 90,
      explanation: 'Customer validation is critical to understand if you\'re solving a real problem',
      recommendation: data.idea.customers_interviewed < 30 ? 'Conduct at least 30 interviews to get reliable validation' : 'Excellent validation work',
      impact: 15
    });

    // Problem confirmation
    const confirmScore = data.idea.problem_confirmation_pct > 70 ? 90 : data.idea.problem_confirmation_pct >= 40 ? 50 : 25;
    breakdown.push({
      name: 'Problem Confirmation',
      category: 'idea',
      zone: data.idea.problem_confirmation_pct > 70 ? 'green' : data.idea.problem_confirmation_pct >= 40 ? 'yellow' : 'red',
      value: data.idea.problem_confirmation_pct,
      displayValue: `${data.idea.problem_confirmation_pct}% confirmed`,
      currentScore: confirmScore,
      maxScore: 90,
      explanation: 'High confirmation rate validates you\'re solving a real problem',
      recommendation: confirmScore < 50 ? 'Refine your problem hypothesis and interview more users' : 'Strong problem validation',
      impact: 14
    });

    // Willingness to pay
    const wtpScore = data.idea.willingness_to_pay_pct > 40 ? 90 : data.idea.willingness_to_pay_pct >= 20 ? 50 : 25;
    breakdown.push({
      name: 'Willingness to Pay',
      category: 'idea',
      zone: data.idea.willingness_to_pay_pct > 40 ? 'green' : data.idea.willingness_to_pay_pct >= 20 ? 'yellow' : 'red',
      value: data.idea.willingness_to_pay_pct,
      displayValue: `${data.idea.willingness_to_pay_pct}% willing`,
      currentScore: wtpScore,
      maxScore: 90,
      explanation: 'Willingness to pay indicates the severity of the pain point',
      recommendation: wtpScore < 50 ? 'Focus on articulating value and finding users with urgent needs' : 'Strong monetization potential',
      impact: 16
    });

    // TAM
    const tamScore = data.idea.tam >= 1000000000 ? 90 : data.idea.tam >= 100000000 ? 50 : 25;
    breakdown.push({
      name: 'Total Addressable Market',
      category: 'idea',
      zone: data.idea.tam >= 1000000000 ? 'green' : data.idea.tam >= 100000000 ? 'yellow' : 'red',
      value: data.idea.tam,
      displayValue: `$${(data.idea.tam / 1000000).toFixed(0)}M`,
      currentScore: tamScore,
      maxScore: 90,
      explanation: 'Large TAM enables bigger outcomes but also attracts more competition',
      recommendation: tamScore < 50 ? 'Validate if niche is too small or expand addressable market' : 'Strong market opportunity',
      impact: 13
    });

    // Product metrics - comprehensive breakdown
    const demand = data.product.people_reached > 0 
      ? (data.product.users_willing_to_pay / data.product.people_reached) * 100 
      : 0;
    const demandScore = demand >= 30 ? 90 : demand >= 10 ? 50 : 25;
    breakdown.push({
      name: 'Demand',
      category: 'product',
      zone: demand >= 30 ? 'green' : demand >= 10 ? 'yellow' : 'red',
      value: demand,
      displayValue: `${demand.toFixed(1)}%`,
      currentScore: demandScore,
      maxScore: 90,
      explanation: 'Conversion rate from outreach to willing customers',
      recommendation: demandScore < 50 ? 'Improve targeting or value proposition' : 'Strong product demand',
      impact: 18
    });

    // PMF Score
    const pmfScore = data.product.pmf_very_disappointed >= 40 ? 90 : data.product.pmf_very_disappointed >= 10 ? 50 : 25;
    breakdown.push({
      name: 'Product-Market Fit',
      category: 'product',
      zone: data.product.pmf_very_disappointed >= 40 ? 'green' : data.product.pmf_very_disappointed >= 10 ? 'yellow' : 'red',
      value: data.product.pmf_very_disappointed,
      displayValue: `${data.product.pmf_very_disappointed}% very disappointed`,
      currentScore: pmfScore,
      maxScore: 90,
      explanation: 'PMF score below 40% indicates you haven\'t found product-market fit yet',
      recommendation: pmfScore < 50 ? 'Focus on solving the core pain point better for a smaller segment' : 'Strong PMF achieved',
      impact: 20
    });

    // Retention
    const retentionScore = data.product.retention_30_day > 40 ? 90 : data.product.retention_30_day >= 20 ? 50 : 25;
    breakdown.push({
      name: '30-day Retention',
      category: 'product',
      zone: data.product.retention_30_day > 40 ? 'green' : data.product.retention_30_day >= 20 ? 'yellow' : 'red',
      value: data.product.retention_30_day,
      displayValue: `${data.product.retention_30_day}% retained`,
      currentScore: retentionScore,
      maxScore: 90,
      explanation: 'Low retention means users aren\'t finding ongoing value',
      recommendation: retentionScore < 50 ? 'Implement onboarding improvements and add engagement loops' : 'Excellent retention',
      impact: 18
    });

    // Churn
    const churnScore = data.product.monthly_churn < 5 ? 90 : data.product.monthly_churn <= 10 ? 50 : 25;
    breakdown.push({
      name: 'Monthly Churn Rate',
      category: 'product',
      zone: data.product.monthly_churn < 5 ? 'green' : data.product.monthly_churn <= 10 ? 'yellow' : 'red',
      value: data.product.monthly_churn,
      displayValue: `${data.product.monthly_churn}% churn`,
      currentScore: churnScore,
      maxScore: 90,
      explanation: 'High churn indicates product isn\'t sticky enough',
      recommendation: churnScore < 50 ? 'Analyze why users leave and address top reasons' : 'Good churn rate',
      impact: 15
    });

    // Team metrics
    const cofounderScore = data.team.cofounder_relationship === 'highly_productive' ? 90 : 
                           data.team.cofounder_relationship === 'generally_good' ? 50 : 25;
    breakdown.push({
      name: 'Cofounder Relationship',
      category: 'team',
      zone: cofounderScore >= 75 ? 'green' : cofounderScore >= 50 ? 'yellow' : 'red',
      value: data.team.cofounder_relationship,
      displayValue: data.team.cofounder_relationship?.replace(/_/g, ' '),
      currentScore: cofounderScore,
      maxScore: 90,
      explanation: 'Strong cofounder relationships are critical for navigating challenges',
      recommendation: cofounderScore < 50 ? 'Address relationship issues early or consider parting ways' : 'Strong partnership',
      impact: 17
    });

    const techScore = data.team.technical_cofounder === 'yes' ? 90 : 25;
    breakdown.push({
      name: 'Technical Cofounder',
      category: 'team',
      zone: data.team.technical_cofounder === 'yes' ? 'green' : 'red',
      value: data.team.technical_cofounder,
      displayValue: data.team.technical_cofounder === 'yes' ? 'Yes' : 'No',
      currentScore: techScore,
      maxScore: 90,
      explanation: 'Having technical capability in-house is crucial for iteration speed',
      recommendation: techScore < 50 ? 'Find a technical cofounder or learn to code yourself' : 'Technical capability in place',
      impact: 15
    });

    const domainScore = data.team.domain_experience_years > 3 ? 90 : data.team.domain_experience_years >= 1 ? 50 : 25;
    breakdown.push({
      name: 'Domain Experience',
      category: 'team',
      zone: domainScore >= 75 ? 'green' : domainScore >= 50 ? 'yellow' : 'red',
      value: data.team.domain_experience_years,
      displayValue: `${data.team.domain_experience_years} years`,
      currentScore: domainScore,
      maxScore: 90,
      explanation: 'Deep domain knowledge helps identify better opportunities and avoid pitfalls',
      recommendation: domainScore < 50 ? 'Spend more time learning from industry experts' : 'Strong domain expertise',
      impact: 13
    });

    // Execution metrics
    if (data.execution.clv && data.execution.cac && data.execution.cac > 0) {
      const ratio = data.execution.clv / data.execution.cac;
      const ratioScore = ratio >= 3 && ratio < 4 ? 90 : ratio >= 4 ? 50 : 25;
      breakdown.push({
        name: 'CLV:CAC Ratio',
        category: 'execution',
        zone: ratioScore >= 75 ? 'green' : ratioScore >= 50 ? 'yellow' : 'red',
        value: ratio.toFixed(1),
        displayValue: `${ratio.toFixed(1)}:1`,
        currentScore: ratioScore,
        maxScore: 90,
        explanation: 'Your customer lifetime value should be at least 3x your acquisition cost',
        recommendation: ratioScore < 50 ? 'Either increase pricing/retention or reduce acquisition costs' : 'Good unit economics',
        impact: 16
      });
    }

    if (data.execution.valuation) {
      const valuationScore = data.execution.valuation >= 300000 ? 90 : data.execution.valuation >= 150000 ? 50 : 25;
      breakdown.push({
        name: 'Company Valuation',
        category: 'execution',
        zone: valuationScore >= 75 ? 'green' : valuationScore >= 50 ? 'yellow' : 'red',
        value: data.execution.valuation,
        displayValue: `$${(data.execution.valuation / 1000).toFixed(0)}K`,
        currentScore: valuationScore,
        maxScore: 90,
        explanation: 'Valuation reflects market confidence in your business',
        recommendation: valuationScore < 50 ? 'Focus on improving traction metrics to justify higher valuation' : 'Strong valuation',
        impact: 12
      });
    }

    return breakdown;
  };

  const getAIAnalysis = async (data) => {
    // Calculate scores first
    const ideaScore = calculateIdeaScore(data.idea, data.company);
    const productScore = calculateProductScore(data.product);
    const teamScore = calculateTeamScore(data.team);
    const executionScore = calculateExecutionScore(data.execution);
    
    // Build metric breakdown based on actual calculations
    const metricBreakdown = buildMetricBreakdown(data, ideaScore, productScore, teamScore, executionScore);
    
    // Build improvements based on low-scoring metrics
    const improvements = [];
    
    if (data.idea.customers_interviewed < 30) {
      improvements.push({
        metric: 'Customer Interviews',
        priority: 'high',
        why_it_matters: 'Customer validation is the foundation of product-market fit. Without talking to enough customers, you risk building something nobody wants.',
        steps: [
          'Set a goal of 5 customer conversations per week',
          'Prepare open-ended questions about their pain points and workflows',
          'Document findings in a shared database to identify patterns',
          'Focus on understanding the problem deeply, not pitching your solution'
        ],
        target_value: '30+ interviews completed'
      });
    }
    
    if (data.product.pmf_very_disappointed < 40) {
      improvements.push({
        metric: 'Product-Market Fit (Sean Ellis Test)',
        priority: 'high',
        why_it_matters: 'A PMF score below 40% means most users wouldn\'t be disappointed if your product disappeared. This indicates you haven\'t created must-have value yet.',
        steps: [
          'Survey your most engaged users to understand what they love',
          'Double down on the specific use case that\'s working',
          'Remove features that aren\'t core to your value proposition',
          'Re-survey monthly to track improvement'
        ],
        target_value: '40%+ very disappointed responses'
      });
    }
    
    if (data.product.retention_30_day < 40) {
      improvements.push({
        metric: '30-Day Retention',
        priority: 'high',
        why_it_matters: 'Low retention means users try your product but don\'t stick around. This is a red flag that you\'re not delivering ongoing value.',
        steps: [
          'Interview churned users to understand why they left',
          'Improve onboarding to get users to their "aha moment" faster',
          'Add features that create habit loops (daily/weekly engagement)',
          'Implement email/push notifications to bring users back'
        ],
        target_value: '40%+ 30-day retention'
      });
    }
    
    if (!data.company.website_url) {
      improvements.push({
        metric: 'Website',
        priority: 'medium',
        why_it_matters: 'A website is your 24/7 salesperson and establishes credibility. Without it, you\'re losing potential customers and looking unprofessional.',
        steps: [
          'Create a simple one-page site with your value proposition',
          'Include a clear call-to-action (sign up, book a demo, etc.)',
          'Add social proof (testimonials, logos) if available',
          'Ensure it\'s mobile-responsive'
        ],
        target_value: 'Live website with clear value prop'
      });
    }
    
    if (data.execution.clv && data.execution.cac && (data.execution.clv / data.execution.cac) < 3) {
      improvements.push({
        metric: 'Unit Economics (CLV:CAC)',
        priority: 'medium',
        why_it_matters: 'Your business model isn\'t sustainable if it costs more to acquire a customer than they\'re worth. You need at least 3:1 ratio.',
        steps: [
          'Increase pricing if customers aren\'t price-sensitive',
          'Improve retention to increase lifetime value',
          'Find cheaper acquisition channels (content, referrals)',
          'Reduce sales cycle length to lower CAC'
        ],
        target_value: 'CLV:CAC ratio of 3:1 or higher'
      });
    }
    
    // Generate weekly goals
    const weeklyGoals = [
      { goal: 'Complete 10 customer interviews', metric: 'Customer Validation', target: '10 interviews' },
      { goal: 'Ship one feature improvement based on user feedback', metric: 'Product Development', target: '1 feature' },
      { goal: 'Improve onboarding flow to increase activation', metric: 'User Activation', target: 'New onboarding live' }
    ];
    
    return {
      executionScore,
      metricBreakdown,
      feedbackReport: { improvements: improvements.slice(0, 5) },
      weeklyGoals
    };
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'company':
        return <CompanyStep data={formData.company} onChange={(d) => handleStepDataChange('company', d)} />;
      case 'idea':
        return <IdeaStep data={formData.idea} onChange={(d) => handleStepDataChange('idea', d)} />;
      case 'product':
        return <ProductStep data={formData.product} onChange={(d) => handleStepDataChange('product', d)} />;
      case 'team':
        return <TeamStep data={formData.team} onChange={(d) => handleStepDataChange('team', d)} />;
      case 'execution':
        return <ExecutionStep data={formData.execution} onChange={(d) => handleStepDataChange('execution', d)} />;
      default:
        return null;
    }
  };

  const isLastStep = currentIndex === STEPS.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              StartupPulse
            </span>
          </h1>
          <p className="text-slate-400">Measure your startup's health across key dimensions</p>
        </div>

        <StepIndicator currentStep={currentStep} completedSteps={completedSteps} />

        <div className="bg-slate-800/30 backdrop-blur-sm rounded-3xl border border-slate-700/50 p-8 mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
            <Button
              variant="outline"
              onClick={goToPrevStep}
              disabled={currentIndex === 0}
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {isLastStep ? (
              <Button
                onClick={processAssessment}
                disabled={isProcessing}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Get Results
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={goToNextStep}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}